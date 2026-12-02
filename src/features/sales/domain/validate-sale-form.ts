import type { SaleConceptFormErrors } from "./models/sale-concept-form-errors";
import type { SaleForm } from "./models/sale-form";
import type { SaleFormErrors } from "./models/sale-form-errors";

export function validateSaleForm(form: SaleForm): SaleFormErrors {
	const errors: SaleFormErrors = { lines: {} };
	if (!form.client) errors.client = "Selecciona un cliente";
	if (!form.date) errors.date = "Selecciona una fecha";
	if (form.lines.length === 0) errors.concepts = "Agrega al menos un concepto";

	form.lines.forEach((line) => {
		const lineErrors: SaleConceptFormErrors = {};
		if (!line.description.trim()) {
			lineErrors.description = "Escribe una descripción";
		}

		const quantity = Number(line.quantity);
		if (!Number.isFinite(quantity) || quantity <= 0) {
			lineErrors.quantity = "Mayor a 0";
		}

		const unitPrice = Number(line.unitPrice);
		if (!Number.isFinite(unitPrice) || unitPrice < 0) {
			lineErrors.unitPrice = "Mayor o igual a 0";
		}

		if (Object.keys(lineErrors).length > 0) errors.lines[line.key] = lineErrors;
	});

	return errors;
}

export function hasSaleFormErrors(errors: SaleFormErrors) {
	return (
		Boolean(errors.client || errors.date || errors.concepts) ||
		Object.keys(errors.lines).length > 0
	);
}
