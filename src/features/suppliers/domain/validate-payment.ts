import { formatAmount } from "../../../core/lib/format-amount";
import { roundMoney } from "../../../core/lib/round-money";
import { parseAmount } from "../../../core/lib/text";
import type { PaymentForm } from "./models/payment-form";

export function validatePayment(form: PaymentForm, balance: number) {
	const errors: Partial<Record<keyof PaymentForm, string>> = {};
	const amount = parseAmount(form.amount);

	if (!(amount > 0)) {
		errors.amount = "El monto debe ser mayor a 0.";
	} else if (roundMoney(amount) > balance) {
		errors.amount = `No puede ser mayor al saldo (${formatAmount(balance)}).`;
	}
	if (!form.date) errors.date = "Elige una fecha.";

	return errors;
}
