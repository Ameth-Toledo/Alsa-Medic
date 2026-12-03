import { isQuotationAccepted } from "./is-quotation-accepted";
import type { Quotation } from "./models/quotation";
import type { QuotationStatusFilter } from "./models/quotation-status-filter";

function matchesStatus(quotation: Quotation, filter: QuotationStatusFilter) {
	switch (filter) {
		case "Todas":
			return true;
		case "Borrador":
			return quotation.status === "Borrador";
		case "Enviadas":
			return quotation.status === "Enviada";
		case "Aceptadas":
			return isQuotationAccepted(quotation.status);
		case "Rechazadas":
			return quotation.status === "Rechazada";
	}
}

/** Búsqueda por folio o cliente combinada con la pestaña de estado. */
export function filterQuotations(
	quotations: Quotation[],
	query: string,
	filter: QuotationStatusFilter,
) {
	const text = query.trim().toLowerCase();
	return quotations.filter(
		(quotation) =>
			matchesStatus(quotation, filter) &&
			`${quotation.folio} ${quotation.clientName}`.toLowerCase().includes(text),
	);
}
