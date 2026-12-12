export interface TransactionApi {
	id: string;
	number: number;
	folio: string;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	category: string;
	concept: string;
	automatic: boolean;
	project_id?: string | null;
	project?: string | null;
	sale_folio?: string | null;
	sale_payment_id?: string | null;
}

export interface CategoryApi {
	type: "Ingreso" | "Egreso";
	name: string;
	system: boolean;
}
