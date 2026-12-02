import { roundMoney } from "../../../core/lib/round-money";
import type { TaxesTotals } from "./models/taxes-totals";
import type { TaxPurchase } from "./models/tax-purchase";

export function getTaxesTotals(purchases: TaxPurchase[]): TaxesTotals {
	let subtotal = 0;
	let shipping = 0;
	let iva = 0;
	let ivaWithheld = 0;
	let isrWithheld = 0;
	let total = 0;

	for (const purchase of purchases) {
		subtotal += purchase.subtotal;
		shipping += purchase.shipping;
		iva += purchase.iva;
		ivaWithheld += purchase.ivaWithheld;
		isrWithheld += purchase.isrWithheld;
		total += purchase.total;
	}

	return {
		subtotal: roundMoney(subtotal),
		shipping: roundMoney(shipping),
		iva: roundMoney(iva),
		ivaWithheld: roundMoney(ivaWithheld),
		isrWithheld: roundMoney(isrWithheld),
		totalWithheld: roundMoney(ivaWithheld + isrWithheld),
		total: roundMoney(total),
	};
}
