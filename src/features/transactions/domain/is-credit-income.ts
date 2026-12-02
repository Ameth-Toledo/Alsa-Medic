import type { TransactionForm } from "./models/transaction-form";

export function isCreditIncome(form: TransactionForm) {
	return form.type === "Ingreso" && form.origin === "credit";
}
