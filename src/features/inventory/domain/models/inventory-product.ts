export interface InventoryProduct {
	id: string;
	number: number;
	name: string;
	sku?: string;
	unit: string;
	stock: number;
	minimumStock: number;
	cost: number;
	price: number;
	projectId?: string;
	createdAt: string;
}
