import type { QuotationLine } from "../../domain/models/quotation-line";
import type { QuotationTotals } from "../../domain/models/quotation-totals";

export interface QuotationLinesTableProps {
	lines: QuotationLine[];
	totals: QuotationTotals;
	ivaRate: number;
}
