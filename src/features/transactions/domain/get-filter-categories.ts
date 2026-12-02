import { getCategories } from "./get-categories";
import type { Transaction } from "./models/transaction";
import {
	creditIncomeCategory,
	creditPaymentCategory,
} from "./models/transaction-categories";
import type { TransactionFilters } from "./models/transaction-filters";
import type { TransactionType } from "./models/transaction-type";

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
