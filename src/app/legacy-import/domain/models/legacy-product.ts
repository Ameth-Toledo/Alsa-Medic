export interface LegacyProduct {
	id: string;
	folio: string;
	createdAt?: string;
	name: string;
	sku?: string;
	unit?: string;
	stock?: number;
	min?: number;
	cost?: number;
	price?: number;
	projectId?: string;
	/** De dónde nació el producto, ej. `cotizacion`. */
	origin?: string;
}
