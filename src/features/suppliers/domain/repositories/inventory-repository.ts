import type {
	InventoryEntry,
	InventoryProduct,
} from "../models/inventory-product";

/** Lo que Compras necesita de Inventario. */
export interface InventoryRepository {
	getProducts(): InventoryProduct[];
	saveEntry(entry: InventoryEntry): void;
}
