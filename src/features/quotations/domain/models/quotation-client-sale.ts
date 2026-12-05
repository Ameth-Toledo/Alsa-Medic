/** Una venta del cliente, para su estado de cuenta. */
export interface QuotationClientSale {
	folio: string;
	date: string;
	total: number;
	paid: number;
	balance: number;
}
