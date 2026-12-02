import { describe, expect, it } from "vitest";
import type { InventoryMovement } from "../models/inventory-movement";
import type { InventoryMovementForm } from "../models/inventory-movement-form";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryRepository } from "../repositories/inventory-repository";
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

const form: InventoryMovementForm = {
	type: "Salida",
	quantity: "4",
	date: "2026-02-01",
	note: "Uso interno",
};

function createRepository() {
	const movements: InventoryMovement[] = [];
	const repository: InventoryRepository = {
		getProducts: () => [product],
		saveProduct: () => {},
		deleteProduct: () => {},
		getMovements: () => movements,
		saveMovement: (movement) => movements.push(movement),
		deleteMovementsForProduct: () => {},
	};

	return { repository, movements };
}

describe("registrar movimiento de inventario", () => {
	it("descuenta la salida y guarda el movimiento", () => {
		const { repository, movements } = createRepository();
		const updated = new RegisterInventoryMovementUseCase(repository).execute(
			product,
			form,
		);

		expect(updated.stock).toBe(6);
		expect(movements[0]).toMatchObject({
			productId: "prd-1",
			type: "Salida",
			quantity: 4,
			note: "Uso interno",
		});
	});

	it("rechaza una salida mayor a la existencia", () => {
		const { repository } = createRepository();

		expect(() =>
			new RegisterInventoryMovementUseCase(repository).execute(product, {
				...form,
				quantity: "11",
			}),
		).toThrow("La salida supera la existencia disponible.");
	});
});
