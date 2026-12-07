import type { InventoryMovement } from "../models/inventory-movement";
import type { InventoryMovementInput } from "../models/inventory-movement-input";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryProductInput } from "../models/inventory-product-input";
import type { InventoryRepository } from "../repositories/inventory-repository";

/** Repositorio falso para pruebas: guarda en memoria y anota lo que recibe. */
export function createFakeInventoryRepository(products: InventoryProduct[] = [], movements: InventoryMovement[] = []) {
	const created: { input: InventoryProductInput; movementDate: string }[] = [];
	const updated: { id: string; input: InventoryProductInput; movementDate: string }[] = [];
	const deleted: string[] = [];
	const registered: { productId: string; input: InventoryMovementInput }[] = [];

	const repository: InventoryRepository = {
		getProducts: async () => products,
		getMovements: async () => movements,
		createProduct: async (input, movementDate) => {
			created.push({ input, movementDate });
			return { id: "nuevo", number: 9, createdAt: movementDate, ...input };
		},
		updateProduct: async (id, input, movementDate) => {
			updated.push({ id, input, movementDate });
			return { id, number: 1, createdAt: "2026-01-01", ...input };
		},
		deleteProduct: async (id) => {
			deleted.push(id);
		},
		registerMovement: async (productId, input) => {
			registered.push({ productId, input });
			const product = products.find((item) => item.id === productId)!;
			return { ...product, stock: product.stock + (input.type === "Entrada" ? input.quantity : -input.quantity) };
		},
	};

	return { repository, created, updated, deleted, registered };
}
