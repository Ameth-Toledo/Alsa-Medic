export interface LegacyStockMove {
	id: string;
	productId: string;
	type: string;
	qty: number;
	date: string;
	note?: string;
	/** Venta, compra (`sup:`), `adjust` o `init`. */
	ref?: string;
}
