import type { QuotationForm } from "./models/quotation-form";
import type { SaveQuotationInput } from "./models/save-quotation-input";

const DEFAULT_VALIDITY_DAYS = 15;

/** Convierte un formulario ya validado en los datos que se guardan. */
export function buildSaveQuotationInput(form: QuotationForm): SaveQuotationInput {
	return {
		clientId: form.clientId || undefined,
		clientName: form.clientName.trim(),
		date: form.date,
		validityDays: Number(form.validityDays) || DEFAULT_VALIDITY_DAYS,
		ivaRate: Number(form.ivaRate) || 0,
		status: form.status,
		notes: form.notes.trim() || undefined,
		lines: form.lines.map((line) => ({
			description: line.description.trim(),
			quantity: Number(line.quantity),
			unitPrice: Number(line.unitPrice),
			productId: line.productId === "manual" ? undefined : line.productId,
		})),
	};
}
