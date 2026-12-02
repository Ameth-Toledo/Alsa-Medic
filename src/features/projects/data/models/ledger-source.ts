import type { LedgerRecord } from "./ledger-record";

/** Acceso al libro de movimientos que entrega quien compone la app. */
export interface LedgerSource<T extends LedgerRecord> {
	getTransactions(): T[];
	saveTransaction(transaction: T): void;
}
