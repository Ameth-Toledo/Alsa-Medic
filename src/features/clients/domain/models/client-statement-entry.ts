export type ClientStatementKind = "Venta" | "Abono" | "Nota de crédito";

/** Un renglón del estado de cuenta: un cargo (venta) o un abono, con el saldo después de aplicarlo. */
export interface ClientStatementEntry {
	key: string;
	date: string;
	kind: ClientStatementKind;
	/** Folio de la venta a la que pertenece. */
	reference: string;
	detail: string;
	charge: number;
	payment: number;
	balance: number;
}
