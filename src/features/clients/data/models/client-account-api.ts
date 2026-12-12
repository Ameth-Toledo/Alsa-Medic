/** Lo que Clientes necesita de cada venta de `GET /sales` para armar el estado de cuenta. */
export interface SaleAccountApi {
	folio: string;
	client_id: string;
	client: string;
	date: string;
	total: number;
	paid: number;
	credited?: number;
	balance: number;
	payments: {
		id: string;
		date: string;
		amount: number;
		method: string;
		reference?: string | null;
	}[];
	credit_notes: {
		id: string;
		date: string;
		amount: number;
		reason: string;
	}[];
}
