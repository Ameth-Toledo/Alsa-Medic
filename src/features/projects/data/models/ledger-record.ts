/** Campos que el adaptador necesita de un movimiento guardado. */
export interface LedgerRecord {
	id: string;
	number: number;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	concept: string;
	category: string;
	automatic: boolean;
	projectId?: string;
	projectName?: string;
}
