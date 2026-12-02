import type { Purchase } from "./models/purchase";
import type { SupplierPayment } from "./models/supplier-payment";
import { getPurchaseTotal } from "./get-purchase-total";
import { getSupplierBalance } from "./get-supplier-balance";

/** Una compra no se elimina si lo pagado quedaría por encima de lo comprado. */
export function canDeletePurchase(
	purchase: Purchase,
	purchases: Purchase[],
	payments: SupplierPayment[],
) {
	const { balance } = getSupplierBalance(
		purchase.supplierId,
		purchases,
		payments,
	);
	return balance >= getPurchaseTotal(purchase);
}
