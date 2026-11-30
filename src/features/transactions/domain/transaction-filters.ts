import type { Transaction } from "./models/transaction";
import {
	creditIncomeCategory,
	creditPaymentCategory,
} from "./models/transaction-categories";
import type { TransactionType } from "./models/transaction-type";
import { getCategories } from "./transaction-rules";
import type { TransactionFilters } from "./models/transaction-filters";

export const emptyTransactionFilters: TransactionFilters = {
	type: "Todos",
	period: "all",
	category: "",
	projectId: "",
};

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

/** Categorías de la app y de los datos, acotadas al tipo elegido. */
export function getFilterCategories(
	transactions: Transaction[],
	type: TransactionFilters["type"],
) {
	const types: TransactionType[] =
		type === "Todos" ? ["Ingreso", "Egreso"] : [type];

	return [
		...new Set(
			types.flatMap((current) => [
				...getCategories(current),
				current === "Ingreso" ? creditIncomeCategory : creditPaymentCategory,
				...transactions
					.filter((item) => item.type === current)
					.map((item) => item.category),
			]),
		),
	];
}
