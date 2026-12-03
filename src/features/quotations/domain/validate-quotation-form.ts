import type { QuotationForm } from "./models/quotation-form";
import type { QuotationFormErrors } from "./models/quotation-form-errors";
import type { QuotationLineFormErrors } from "./models/quotation-line-form-errors";

export function validateQuotationForm(form: QuotationForm): QuotationFormErrors {
	const errors: QuotationFormErrors = { lineErrors: {} };
	if (!form.clientName.trim()) errors.clientName = "Escribe el nombre del cliente";
	if (!form.date) errors.date = "Selecciona una fecha";

	const validity = Number(form.validityDays);
	if (form.validityDays.trim() && (!Number.isInteger(validity) || validity <= 0)) {
		errors.validityDays = "Entero mayor a 0";
	}

	const iva = Number(form.ivaRate);
	if (form.ivaRate.trim() && (!Number.isFinite(iva) || iva < 0)) {
		errors.ivaRate = "Mayor o igual a 0";
	}

	if (form.lines.length === 0) errors.lines = "Agrega al menos un producto";

	form.lines.forEach((line) => {
		const lineErrors: QuotationLineFormErrors = {};
		if (!line.description.trim()) lineErrors.description = "Escribe una descripción";

		const quantity = Number(line.quantity);
		if (!Number.isFinite(quantity) || quantity <= 0) lineErrors.quantity = "Mayor a 0";

		const unitPrice = Number(line.unitPrice);
		if (!line.unitPrice.trim() || !Number.isFinite(unitPrice) || unitPrice < 0) {
			lineErrors.unitPrice = "Mayor o igual a 0";
		}

		if (Object.keys(lineErrors).length > 0) errors.lineErrors[line.key] = lineErrors;
	});

	return errors;
}

export function hasQuotationFormErrors(errors: QuotationFormErrors) {
	return (
		Boolean(
			errors.clientName ||
				errors.date ||
				errors.validityDays ||
				errors.ivaRate ||
				errors.lines,
		) || Object.keys(errors.lineErrors).length > 0
	);
}
