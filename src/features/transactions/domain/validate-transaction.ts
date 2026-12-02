import { parseAmount } from "../../../core/lib/text";
import { isCreditIncome } from "./is-credit-income";
import type { TransactionForm } from "./models/transaction-form";
import type { TransactionFormErrors } from "./models/transaction-form-errors";

export function validateTransaction(
	form: TransactionForm,
): TransactionFormErrors {
	const errors: TransactionFormErrors = {};

	if (!(parseAmount(form.amount) > 0)) {
		errors.amount = "El monto debe ser mayor a 0.";
	}
	if (!form.date) errors.date = "Elige una fecha.";
	if (!isCreditIncome(form) && !form.category) {
		errors.category = "Elige una categoría.";
	}

	if (isCreditIncome(form)) {
		if (!form.lender.trim()) errors.lender = "Indica quién presta.";
		if (!form.calculation) errors.calculation = "Elige cómo se calcula.";
		if (!(parseAmount(form.annualRate) >= 0)) {
			errors.annualRate = "La tasa debe ser 0 o más.";
		}

		const term = parseAmount(form.termMonths);
		if (!(Number.isInteger(term) && term > 0)) {
			errors.termMonths = "Escribe un entero mayor a 0.";
		}
	}

	return errors;
}
