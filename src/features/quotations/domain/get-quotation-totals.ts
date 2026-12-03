import { roundMoney } from "../../../core/lib/round-money";
import type { QuotationLine } from "./models/quotation-line";
import type { QuotationTotals } from "./models/quotation-totals";

/** Subtotal = Σ cantidad × precio; IVA = subtotal × IVA %; total = subtotal + IVA. */
export function getQuotationTotals(
	lines: Pick<QuotationLine, "quantity" | "unitPrice">[],
	ivaRate: number,
): QuotationTotals {
	const subtotal = roundMoney(
		lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0),
	);
	const iva = roundMoney((subtotal * Math.max(0, ivaRate)) / 100);
	return { subtotal, iva, total: roundMoney(subtotal + iva) };
}
