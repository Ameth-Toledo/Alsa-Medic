export interface ClientPaymentInput {
	saleFolio: string;
	amount: number;
	date: string;
	method: string;
	reference?: string;
}
