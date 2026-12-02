/** Lo que Bancos necesita saber de un movimiento de dinero. */
export interface BankMovement {
	id: string;
	number: number;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	category: string;
	concept: string;
	/** Folio propio, por ejemplo el de un abono de venta. */
	code?: string;
}
