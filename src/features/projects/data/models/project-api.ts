export interface ProjectApi {
	id: string;
	number: number;
	name: string;
	kind: "Productos" | "Servicios";
	status: "Activo" | "Pausado" | "Completado" | "Cancelado";
	client_id?: string | null;
	client?: string | null;
	income_goal: number;
	start_date?: string | null;
	target_date?: string | null;
	notes?: string | null;
	created_at: string;
}

export interface ProjectApiInput {
	name: string;
	kind: string;
	status: string;
	client_id: string | null;
	income_goal: number;
	start_date: string | null;
	target_date: string | null;
	notes: string | null;
}

export interface SaleApiSummary {
	folio: string;
	date: string;
	client: string;
	project_id?: string | null;
	project?: string | null;
	total: number;
	paid: number;
	balance: number;
}

export interface TransactionApiSummary {
	id: string;
	number: number;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	category: string;
	concept: string;
	automatic: boolean;
	project_id?: string | null;
	project?: string | null;
}
