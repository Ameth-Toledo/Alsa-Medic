export interface SaleIncomeMovement {
	id: string;
	folio: string;
	number: number;
	saleFolio: string;
	date: string;
	amount: number;
	concept: string;
	project?: string;
}
