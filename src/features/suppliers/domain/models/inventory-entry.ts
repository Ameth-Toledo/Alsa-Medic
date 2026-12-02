/** Entrada que el módulo de Inventario aplicará a sus existencias. */
export interface InventoryEntry {
	id: string;
	purchaseId: string;
	productId: string;
	date: string;
	quantity: number;
	detail: string;
}
