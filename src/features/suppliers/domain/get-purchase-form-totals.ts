import { roundMoney } from "../../../core/lib/round-money";
import { parseAmount } from "../../../core/lib/text";
import type { PurchaseForm } from "./models/purchase-form";
import type { PurchaseFormTotals } from "./models/purchase-form-totals";
import { TAX_RATE } from "./tax-rate";

export function getPurchaseFormTotals(form: PurchaseForm): PurchaseFormTotals {
	const subtotal = roundMoney(
		form.items.reduce(
			(sum, item) =>
				sum +
				(parseAmount(item.quantity) || 0) * (parseAmount(item.unitCost) || 0),
			0,
		),
	);
	const shipping = roundMoney(parseAmount(form.shipping) || 0);
	const tax = form.includesTax ? roundMoney(subtotal * TAX_RATE) : 0;

	return { subtotal, shipping, tax, total: roundMoney(subtotal + shipping + tax) };
}
