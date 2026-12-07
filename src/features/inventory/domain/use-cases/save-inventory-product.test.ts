import { describe, expect, it } from "vitest";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryProductForm } from "../models/inventory-product-form";
import { createFakeInventoryRepository } from "./fake-inventory-repository";
import { buildInventoryProductInput, SaveInventoryProductUseCase } from "./save-inventory-product";

const form: InventoryProductForm = {
	name: "  Jeringa 10 ml ",
	sku: " jer-10 ",
	unit: "",
	stock: "12",
	minimumStock: "3",
	cost: "10.005",
	price: "25",
	projectId: "",
};

const current: InventoryProduct = {
	id: "prd-1",
	number: 1,
	name: "Jeringa",
	unit: "pza",
	stock: 5,
	minimumStock: 1,
	cost: 1,
	price: 2,
	createdAt: "2026-01-01",
};

describe("guardar producto de inventario", () => {
	it("limpia el formulario: SKU en mayúsculas, unidad por defecto y precios a centavos", () => {
		expect(buildInventoryProductInput(form)).toEqual({
			name: "Jeringa 10 ml",
			sku: "JER-10",
			unit: "pza",
			stock: 12,
			minimumStock: 3,
			cost: 10.01,
			price: 25,
			projectId: undefined,
		});
	});

	it("crea mandando la fecha de hoy para el movimiento de existencia inicial", async () => {
		const { repository, created } = createFakeInventoryRepository();

		await new SaveInventoryProductUseCase(repository).execute(form, undefined, new Date(2026, 11, 6));

		expect(created).toHaveLength(1);
		expect(created[0].movementDate).toBe("2026-12-06");
		expect(created[0].input).toMatchObject({ name: "Jeringa 10 ml", stock: 12 });
	});

	it("actualiza por id; el ajuste de existencia lo registra la API, no el frontend", async () => {
		const { repository, updated, created } = createFakeInventoryRepository([current]);

		const saved = await new SaveInventoryProductUseCase(repository).execute(form, current, new Date(2026, 11, 6));

		expect(created).toHaveLength(0);
		expect(updated).toHaveLength(1);
		expect(updated[0]).toMatchObject({ id: "prd-1", movementDate: "2026-12-06" });
		expect(saved).toMatchObject({ id: "prd-1", stock: 12 });
	});
});
