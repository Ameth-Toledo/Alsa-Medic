import { describe, expect, it } from "vitest";
import type { InventoryMovement } from "../models/inventory-movement";
import type { InventoryProductForm } from "../models/inventory-product-form";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryRepository } from "../repositories/inventory-repository";
import { SaveInventoryProductUseCase } from "./save-inventory-product";

const form: InventoryProductForm = {
	name: "Producto",
	sku: " SKU-1 ",
	unit: "pza",
	stock: "10",
	minimumStock: "2",
	cost: "4",
	price: "10",
	projectId: "",
};

function createRepository(products: InventoryProduct[] = []) {
	const movements: InventoryMovement[] = [];
	const repository: InventoryRepository = {
		getProducts: () => products,
		saveProduct: (product) => {
			const index = products.findIndex((item) => item.id === product.id);
			if (index >= 0) products[index] = product;
			else products.push(product);
		},
		deleteProduct: (productId) => {
			const index = products.findIndex((item) => item.id === productId);
			if (index >= 0) products.splice(index, 1);
		},
		getMovements: () => movements,
		saveMovement: (movement) => movements.push(movement),
		deleteMovementsForProduct: () => {},
	};

	return { repository, movements };
}

describe("guardar producto de inventario", () => {
	it("crea la existencia inicial como entrada", () => {
		const { repository, movements } = createRepository();
		const product = new SaveInventoryProductUseCase(repository).execute(form);

		expect(product).toMatchObject({ id: "prd-1", sku: "SKU-1", stock: 10 });
		expect(movements[0]).toMatchObject({
			productId: "prd-1",
			type: "Entrada",
			quantity: 10,
			note: "Existencia inicial",
		});
	});

	it("registra un ajuste al editar la existencia", () => {
		const current: InventoryProduct = {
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
		const { repository, movements } = createRepository([current]);

		new SaveInventoryProductUseCase(repository).execute(
			{ ...form, stock: "7" },
			current,
		);

		expect(movements[0]).toMatchObject({
			productId: "prd-1",
			type: "Salida",
			quantity: 3,
			note: "Ajuste de existencia",
		});
	});
});
