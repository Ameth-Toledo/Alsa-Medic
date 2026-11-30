import type { InventoryEntry } from "../models/inventory-entry";
import type { InventoryProduct } from "../models/inventory-product";

/** Lo que Compras necesita de Inventario. */
export interface InventoryRepository {
	getProducts(): InventoryProduct[];
	saveEntry(entry: InventoryEntry): void;
	deleteEntriesByPurchase(purchaseId: string): void;
}
