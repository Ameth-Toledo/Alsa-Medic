import { roundMoney } from "../../../core/lib/round-money";
import { getQuotationTotals } from "./get-quotation-totals";
import { isQuotationAccepted } from "./is-quotation-accepted";
import type { Quotation } from "./models/quotation";
import type { QuotationsSummary } from "./models/quotations-summary";

export function getQuotationsSummary(quotations: Quotation[]): QuotationsSummary {
	return {
		count: quotations.length,
		totalAmount: roundMoney(
			quotations.reduce(
				(sum, quotation) =>
					sum + getQuotationTotals(quotation.lines, quotation.ivaRate).total,
				0,
			),
		),
		accepted: quotations.filter((quotation) => isQuotationAccepted(quotation.status))
			.length,
	};
}
