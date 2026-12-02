import { roundMoney } from "../../../core/lib/round-money";
import { getPurchaseTotal } from "./get-purchase-total";
import type { Purchase } from "./models/purchase";
import type { SupplierBalance } from "./models/supplier-balance";
import type { SupplierPayment } from "./models/supplier-payment";

export function getSupplierBalance(
	supplierId: string,
	purchases: Purchase[],
	payments: SupplierPayment[],
): SupplierBalance {
	const invested = roundMoney(
		purchases
			.filter((item) => item.supplierId === supplierId)
			.reduce((sum, item) => sum + getPurchaseTotal(item), 0),
	);
	const paid = roundMoney(
		payments
			.filter((item) => item.supplierId === supplierId)
			.reduce((sum, item) => sum + item.amount, 0),
	);

	return { invested, paid, balance: roundMoney(invested - paid) };
}
