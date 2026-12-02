import { roundMoney } from "../../../../core/lib/round-money";
import type { ReportSaleInput } from "../models/report-sale-input";

export function getSaleCollected(sale: ReportSaleInput) {
	if (sale.payments?.length) {
		return roundMoney(
			sale.payments.reduce((sum, payment) => sum + payment.amount, 0),
		);
	}

	return roundMoney(sale.paid);
}
