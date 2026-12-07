import type { Transaction } from "./models/transaction";
import type { TransactionCategory } from "./models/transaction-category";
import type { TransactionFilters } from "./models/transaction-filters";
import type { TransactionType } from "./models/transaction-type";

/** Categorías de la API y de los datos (incluidas las del sistema), acotadas al tipo elegido. */
export function getFilterCategories(
	categories: TransactionCategory[],
	transactions: Transaction[],
	type: TransactionFilters["type"],
) {
	const types: TransactionType[] = type === "Todos" ? ["Ingreso", "Egreso"] : [type];

	return [
		...new Set(
			types.flatMap((current) => [
				...categories.filter((item) => item.type === current).map((item) => item.name),
				...transactions.filter((item) => item.type === current).map((item) => item.category),
			]),
		),
	];
}
