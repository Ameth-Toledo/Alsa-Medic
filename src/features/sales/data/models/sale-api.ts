export interface SaleApi {
	id: string;
	folio: string;
	quotation_folio?: string | null;
	date: string;
	client_id: string;
	client: string;
	project_id?: string | null;
	project?: string | null;
	notes?: string | null;
	concepts: {
		description: string;
		type: "Producto" | "Servicio";
		quantity: number;
		unit_price: number;
		product_id?: string | null;
	}[];
	payments: {
		id: string;
		date: string;
		amount: number;
		method: string;
		reference?: string | null;
		note?: string | null;
		project_id?: string | null;
		project?: string | null;
	}[];
	credit_notes: {
		id: string;
		date: string;
		amount: number;
		reason: string;
		note?: string | null;
	}[];
	total: number;
	paid: number;
	credited: number;
	balance: number;
	status: string;
}

/** Lo mínimo que las opciones del formulario toman de otros recursos. */
export interface NamedApi {
	id: string;
	name: string;
}

export interface ProductApi extends NamedApi {
	price: number;
}
