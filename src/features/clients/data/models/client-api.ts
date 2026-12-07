export interface ClientApi {
	id: string;
	number: number;
	name: string;
	contact?: string | null;
	phone?: string | null;
	email?: string | null;
	rfc?: string | null;
	address?: string | null;
	notes?: string | null;
}

/** Cuerpo de POST/PUT: los campos vacíos viajan como `null` para que el servidor los borre. */
export interface ClientApiInput {
	name: string;
	contact: string | null;
	phone: string | null;
	email: string | null;
	rfc: string | null;
	address: string | null;
	notes: string | null;
}

/** Lo que Clientes necesita de cada venta de `GET /sales`. */
export interface SaleSummaryApi {
	client_id: string;
	client: string;
	total: number;
	balance: number;
}
