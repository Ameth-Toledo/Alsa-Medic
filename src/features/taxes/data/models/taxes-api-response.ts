export interface TaxPurchaseApi {
	id: string;
	date: string;
	supplier: string;
	concept: string;
	subtotal: number;
	shipping: number;
	iva: number;
	iva_withheld: number;
	isr_withheld: number;
	total: number;
}

export interface TaxesTotalsApi {
	subtotal: number;
	shipping: number;
	iva: number;
	iva_withheld: number;
	isr_withheld: number;
	total_withheld: number;
	total: number;
}

export interface TaxesApiResponse {
	period: "historic" | "month" | "year";
	purchases: TaxPurchaseApi[];
	totals: TaxesTotalsApi;
}
