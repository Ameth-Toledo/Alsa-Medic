import type { TransactionCategory } from "./models/transaction-category";
import type { TransactionType } from "./models/transaction-type";

/** Categorías que se pueden elegir a mano para el tipo; las del sistema quedan fuera. */
export function getCategories(categories: TransactionCategory[], type: TransactionType): string[] {
	return categories.filter((item) => item.type === type && !item.system).map((item) => item.name);
}
