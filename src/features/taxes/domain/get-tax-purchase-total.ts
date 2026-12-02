import { roundMoney } from "../../../core/lib/round-money";
import type { TaxPurchase } from "./models/tax-purchase";

export function getTaxPurchaseTotal(
	purchase: Pick<
		TaxPurchase,
		"subtotal" | "shipping" | "iva" | "ivaWithheld" | "isrWithheld"
	>,
) {
	return roundMoney(
		purchase.subtotal +
			purchase.shipping +
			purchase.iva -
			purchase.ivaWithheld -
			purchase.isrWithheld,
	);
}
