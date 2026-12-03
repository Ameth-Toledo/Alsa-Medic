import type { Quotation } from "../../domain/models/quotation";

/** Una cotización lista para pintarse en la tabla. */
export interface QuotationRow {
	quotation: Quotation;
	total: number;
	conceptCount: number;
	detailHref: string;
}
