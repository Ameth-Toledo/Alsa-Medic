import type { Transaction } from "./models/transaction";

/** Consecutivo `MOV-`; los folios externos (abonos) llevan el suyo. */
export function getNextTransactionNumber(transactions: Transaction[]) {
	const numbers = transactions.filter((item) => !item.code).map((item) => item.number);
	return Math.max(0, ...numbers) + 1;
}
