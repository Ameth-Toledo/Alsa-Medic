import { getQuotationTotals } from "./get-quotation-totals";
import type { QuotationForm } from "./models/quotation-form";
import type { QuotationTotals } from "./models/quotation-totals";

/** Totales en tiempo real del formulario; lo que aún no es número cuenta como 0. */
export function getQuotationFormTotals(form: QuotationForm): QuotationTotals {
	return getQuotationTotals(
		form.lines.map((line) => ({
			quantity: Number(line.quantity) || 0,
			unitPrice: Number(line.unitPrice) || 0,
		})),
		Number(form.ivaRate) || 0,
	);
}
