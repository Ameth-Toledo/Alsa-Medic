/** Campos que el adaptador necesita de una venta guardada. */
export interface SaleRecord {
	folio: string;
	date: string;
	client: string;
	total: number;
	paid: number;
}
