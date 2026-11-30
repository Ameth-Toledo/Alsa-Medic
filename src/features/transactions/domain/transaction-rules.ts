import { roundMoney } from "../../../core/lib/round-money";
import { parseAmount } from "../../../core/lib/text";
import type { MonthlyCashFlow } from "./models/monthly-cash-flow";
import type { Transaction } from "./models/transaction";
import {
	creditIncomeCategory,
	expenseCategories,
	incomeCategories,
} from "./models/transaction-categories";
import type { TransactionForm } from "./models/transaction-form";
import type { TransactionFormErrors } from "./models/transaction-form-errors";
import type { TransactionType } from "./models/transaction-type";

export function getTransactionCode(transaction: Pick<Transaction, "number" | "code">) {
	return transaction.code ?? `MOV-${String(transaction.number).padStart(4, "0")}`;
}

/** Consecutivo `MOV-`; los folios externos (abonos) llevan el suyo. */
export function getNextTransactionNumber(transactions: Transaction[]) {
	const numbers = transactions.filter((item) => !item.code).map((item) => item.number);
	return Math.max(0, ...numbers) + 1;
}

export function getCategories(type: TransactionType): readonly string[] {
	return type === "Ingreso" ? incomeCategories : expenseCategories;
}

export function isCreditIncome(form: TransactionForm) {
	return form.type === "Ingreso" && form.origin === "credit";
}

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

/** De la más reciente a la más antigua; con la misma fecha, por folio. */
export function sortTransactions(transactions: Transaction[]) {
	return [...transactions].sort(
		(a, b) => b.date.localeCompare(a.date) || b.number - a.number,
	);
}

export function sumAmounts(transactions: Transaction[]) {
	return roundMoney(
		transactions.reduce((total, item) => total + item.amount, 0),
	);
}

export function getTotals(transactions: Transaction[]) {
	const income = sumAmounts(
		transactions.filter((item) => item.type === "Ingreso"),
	);
	const expense = sumAmounts(
		transactions.filter((item) => item.type === "Egreso"),
	);

	return { income, expense, balance: roundMoney(income - expense) };
}

export function sumByCategory(transactions: Transaction[], category: string) {
	return sumAmounts(
		transactions.filter((item) => item.category === category),
	);
}

export function getCreditIncome(transactions: Transaction[]) {
	return sumByCategory(transactions, creditIncomeCategory);
}

/** Últimos `months` meses, incluido el de `today`. */
export function getMonthlyCashFlow(
	transactions: Transaction[],
	today: Date,
	months = 6,
): MonthlyCashFlow[] {
	return Array.from({ length: months }, (_, index) => {
		const date = new Date(
			today.getFullYear(),
			today.getMonth() - (months - 1 - index),
			1,
		);
		const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
		const { income, expense } = getTotals(
			transactions.filter((item) => item.date.startsWith(key)),
		);

		return { key, income, expense };
	});
}
