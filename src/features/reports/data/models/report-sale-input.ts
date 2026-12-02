export interface ReportSaleInput {
	folio: string;
	date: string;
	total: number;
	paid: number;
	project?: string;
	concepts?: {
		type: string;
		quantity: number;
		unitPrice: number;
	}[];
	payments?: {
		id: string;
		date: string;
		amount: number;
	}[];
}
