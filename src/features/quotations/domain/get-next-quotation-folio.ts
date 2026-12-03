import type { Quotation } from "./models/quotation";

/** Folio consecutivo: COT-01, COT-02 … COT-1000. */
export function getNextQuotationFolio(quotations: Pick<Quotation, "folio">[]) {
	const numbers = quotations
		.map((quotation) => Number(quotation.folio.replace(/^COT-/, "")))
		.filter((value) => Number.isInteger(value) && value > 0);
	return `COT-${String(Math.max(0, ...numbers) + 1).padStart(2, "0")}`;
}
