import type { InventoryProduct } from "../models/inventory-product";

/** Lo que Compras necesita de Inventario: los artículos que se pueden comprar. */
export interface InventoryRepository {
	getProducts(): Promise<InventoryProduct[]>;
}
