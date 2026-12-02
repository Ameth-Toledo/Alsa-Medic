import { parseAmount } from "../../../core/lib/text";
import { getCreditFigures } from "./get-credit-figures";
import type { Credit } from "./models/credit";
import type { CreditPaymentForm } from "./models/credit-payment-form";
import type { CreditPaymentFormErrors } from "./models/credit-payment-form-errors";
import { creditPaymentMethods } from "./models/credit-payment-method";

export function validateCreditPayment(
	form: CreditPaymentForm,
	credit: Credit,
): CreditPaymentFormErrors {
	const errors: CreditPaymentFormErrors = {};
	const { balance, isSettled } = getCreditFigures(credit);
	const amount = parseAmount(form.amount);

	if (isSettled) {
		errors.amount = "Este crédito ya está liquidado.";
	} else if (!Number.isFinite(amount) || amount <= 0) {
		errors.amount = "El monto del pago debe ser mayor a 0.";
	} else if (amount > balance) {
		errors.amount = "El pago no puede ser mayor al saldo pendiente.";
	}

	if (!form.date) errors.date = "Selecciona la fecha del pago.";
	if (!creditPaymentMethods.includes(form.method)) {
		errors.method = "Selecciona un método de pago.";
	}

	return errors;
}
