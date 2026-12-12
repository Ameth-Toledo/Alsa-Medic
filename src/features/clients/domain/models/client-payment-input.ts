export interface ClientPaymentInput {
	saleFolio: string;
	amount: number;
	date: string;
	method: string;
	reference?: string;
	/** Sin proyecto, el ingreso toma el de la venta. */
	projectId?: string;
}
