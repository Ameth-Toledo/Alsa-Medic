import type { Transaction } from "./models/transaction";
import type { TransactionFilters } from "./models/transaction-filters";

/** `today` en formato AAAA-MM-DD. */
export function filterTransactions(
	transactions: Transaction[],
	filters: TransactionFilters,
	today: string,
) {
	const prefix =
		filters.period === "month"
			? today.slice(0, 7)
			: filters.period === "year"
				? today.slice(0, 4)
				: "";

	return transactions.filter(
		(item) =>
			(filters.type === "Todos" || item.type === filters.type) &&
			item.date.startsWith(prefix) &&
			(!filters.category || item.category === filters.category) &&
			(!filters.projectId || item.projectId === filters.projectId),
	);
}
