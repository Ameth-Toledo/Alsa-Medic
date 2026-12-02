import { roundMoney } from "../../../core/lib/round-money";
import type { Purchase } from "./models/purchase";

export function getPurchaseTotal(purchase: Purchase) {
	return roundMoney(
		purchase.subtotal +
			purchase.shipping +
			purchase.tax -
			(purchase.ivaWithheld ?? 0) -
			(purchase.isrWithheld ?? 0),
	);
}
