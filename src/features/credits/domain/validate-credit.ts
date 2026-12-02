import { parseAmount } from "../../../core/lib/text";
import { creditCalculationMethods } from "./models/credit-calculation-method";
import type { CreditForm } from "./models/credit-form";
import type { CreditFormErrors } from "./models/credit-form-errors";

export function validateCredit(form: CreditForm): CreditFormErrors {
	const errors: CreditFormErrors = {};

	if (!form.creditor.trim()) {
		errors.creditor = "Escribe quién te presta.";
	}
	if (!creditCalculationMethods.includes(form.calculationMethod)) {
		errors.calculationMethod = "Selecciona cómo se calcula lo que debes.";
	}

	const amount = parseAmount(form.amount);
	if (!Number.isFinite(amount) || amount <= 0) {
		errors.amount = "El monto recibido debe ser mayor a 0.";
	}

	if (form.calculationMethod === "fixed") {
		const fixedTotal = parseAmount(form.fixedTotal);
		if (!Number.isFinite(fixedTotal) || fixedTotal <= 0) {
			errors.fixedTotal = "Escribe el total pactado a devolver.";
		} else if (Number.isFinite(amount) && fixedTotal < amount) {
			errors.fixedTotal = "El total a devolver no puede ser menor al monto recibido.";
		}
	} else {
		const annualRate = parseAmount(form.annualRate);
		if (!Number.isFinite(annualRate) || annualRate < 0) {
			errors.annualRate = "La tasa anual debe ser mayor o igual a 0.";
		}
	}

	const termMonths = parseAmount(form.termMonths);
	if (!Number.isInteger(termMonths) || termMonths <= 0) {
		errors.termMonths = "El plazo debe ser un número entero de meses.";
	}
	if (!form.date) errors.date = "Selecciona la fecha de disposición.";

	return errors;
}
