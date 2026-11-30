/** Registro que Ventas guarda al registrar un abono. */
export interface SaleIncomeRecord {
	id: string;
	number: number;
	saleFolio: string;
	date: string;
	amount: number;
	concept: string;
	project?: string;
}
