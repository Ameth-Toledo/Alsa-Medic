import type { Transaction } from "./models/transaction";

/** Folio visible: el externo (ABO-) o el consecutivo MOV-. */
export function getTransactionCode(transaction: Pick<Transaction, "number" | "code">) {
	return transaction.code ?? `MOV-${String(transaction.number).padStart(4, "0")}`;
}
