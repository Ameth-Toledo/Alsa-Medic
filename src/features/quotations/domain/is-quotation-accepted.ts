import type { QuotationStatus } from "./models/quotation-status";

/** Una cotización convertida en venta también cuenta como aceptada. */
export function isQuotationAccepted(status: QuotationStatus) {
	return status === "Aceptada" || status === "Convertida en venta";
}
