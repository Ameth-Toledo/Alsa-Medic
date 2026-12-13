import { getSaleCredit, roundMoney } from "./sale-status-rules";
import type { Sale } from "./models/sale";

/** Lo que ya se aplicó a la venta: abonos más notas de crédito. */
export function getSaleApplied(sale: Sale) {
	return roundMoney(sale.paid + getSaleCredit(sale));
}
