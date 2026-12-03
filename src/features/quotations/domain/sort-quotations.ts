import type { Quotation } from "./models/quotation";

function folioNumber(folio: string) {
	return Number(folio.replace(/\D/g, "")) || 0;
}

/** De la más reciente a la más antigua; en el mismo día, el folio mayor primero. */
export function sortQuotations(quotations: Quotation[]) {
	return [...quotations].sort(
		(left, right) =>
			right.date.localeCompare(left.date) ||
			folioNumber(right.folio) - folioNumber(left.folio),
	);
}
