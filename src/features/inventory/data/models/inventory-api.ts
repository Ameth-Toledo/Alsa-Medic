export interface InventoryProductApi {
	id: string;
	number: number;
	name: string;
	sku?: string | null;
	unit: string;
	stock: number;
	minimum_stock: number;
	cost: number;
	price: number;
	project_id?: string | null;
	created_at: string;
}

export interface InventoryMovementApi {
	id: string;
	number: number;
	product_id: string;
	date: string;
	type: "Entrada" | "Salida";
	quantity: number;
	note?: string | null;
	sale_folio?: string | null;
}

export interface RegisterMovementApiResponse {
	movement: InventoryMovementApi;
	product: InventoryProductApi;
}
