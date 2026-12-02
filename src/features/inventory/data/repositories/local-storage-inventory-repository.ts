import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { InventoryMovement } from "../../domain/models/inventory-movement";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryRepository } from "../../domain/repositories/inventory-repository";
import { seedInventoryMovements } from "../constants/seed-inventory-movements";
import { seedInventoryProducts } from "../constants/seed-inventory-products";

const products = createLocalStorageCollection<InventoryProduct>(
	"alsa-medic-inventory-products",
	seedInventoryProducts,
);
const movements = createLocalStorageCollection<InventoryMovement>(
	"alsa-medic-inventory-movements",
	seedInventoryMovements,
);

export const localStorageInventoryRepository: InventoryRepository = {
	getProducts: () => products.read(),

	saveProduct: (product) => {
		const items = products.read();
		const exists = items.some((item) => item.id === product.id);
		products.write(
			exists
				? items.map((item) => (item.id === product.id ? product : item))
				: [...items, product],
		);
	},

	deleteProduct: (productId) => {
		products.write(products.read().filter((item) => item.id !== productId));
	},

	getMovements: () => movements.read(),

	saveMovement: (movement) => {
		const items = movements.read();
		const exists = items.some((item) => item.id === movement.id);
		movements.write(
			exists
				? items.map((item) => (item.id === movement.id ? movement : item))
				: [...items, movement],
		);
	},

	deleteMovementsForProduct: (productId) => {
		movements.write(
			movements.read().filter((item) => item.productId !== productId),
		);
	},
};
