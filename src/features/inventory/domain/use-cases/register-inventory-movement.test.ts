import { describe, expect, it } from "vitest";
import type { InventoryMovementForm } from "../models/inventory-movement-form";
import type { InventoryProduct } from "../models/inventory-product";
import { createFakeInventoryRepository } from "./fake-inventory-repository";
import { RegisterInventoryMovementUseCase } from "./register-inventory-movement";

const product: InventoryProduct = {
	id: "prd-1",
	number: 1,
	name: "Producto",
	unit: "pza",
	stock: 10,
	minimumStock: 2,
	cost: 4,
	price: 10,
	createdAt: "2026-01-01",
};

const form: InventoryMovementForm = { type: "Salida", quantity: "4", date: "2026-02-01", note: " Uso interno " };

describe("registrar movimiento de inventario", () => {
	it("manda el movimiento a la API y devuelve el producto con su existencia actualizada", async () => {
		const { repository, registered } = createFakeInventoryRepository([product]);

		const updated = await new RegisterInventoryMovementUseCase(repository).execute(product, form);

		expect(updated.stock).toBe(6);
		expect(registered).toEqual([
			{ productId: "prd-1", input: { type: "Salida", quantity: 4, date: "2026-02-01", note: "Uso interno" } },
		]);
	});

	it("suma las entradas y deja la nota vacía como indefinida", async () => {
		const { repository, registered } = createFakeInventoryRepository([product]);

		const updated = await new RegisterInventoryMovementUseCase(repository).execute(product, {
			...form,
			type: "Entrada",
			note: "  ",
		});

		expect(updated.stock).toBe(14);
		expect(registered[0].input.note).toBeUndefined();
	});

	it("rechaza una salida mayor a la existencia sin llamar a la API", async () => {
		const { repository, registered } = createFakeInventoryRepository([product]);

		await expect(
			new RegisterInventoryMovementUseCase(repository).execute(product, { ...form, quantity: "11" }),
		).rejects.toThrow("La salida supera la existencia disponible.");
		expect(registered).toHaveLength(0);
	});
});
