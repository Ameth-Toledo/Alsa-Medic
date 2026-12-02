export interface TaxPurchase {
	id: string;
	date: string;
	supplierName: string;
	concept: string;
	subtotal: number;
	shipping: number;
	iva: number;
	ivaWithheld: number;
	isrWithheld: number;
	total: number;
}
