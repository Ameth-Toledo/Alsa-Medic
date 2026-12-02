import type { Transaction } from "./models/transaction";

/** De la más reciente a la más antigua; con la misma fecha, por folio. */
export function sortTransactions(transactions: Transaction[]) {
	return [...transactions].sort(
		(a, b) => b.date.localeCompare(a.date) || b.number - a.number,
	);
}
