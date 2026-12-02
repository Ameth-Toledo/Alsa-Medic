import {
	expenseCategories,
	incomeCategories,
} from "./models/transaction-categories";
import type { TransactionType } from "./models/transaction-type";

export function getCategories(type: TransactionType): readonly string[] {
	return type === "Ingreso" ? incomeCategories : expenseCategories;
}
