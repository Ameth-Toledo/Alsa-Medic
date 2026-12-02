import { toIsoDate } from "../../../core/lib/format-date";
import type { TaxPeriod } from "./models/tax-period";
import type { TaxPurchase } from "./models/tax-purchase";

function hasTaxes(purchase: TaxPurchase) {
	return (
		purchase.iva > 0 ||
		purchase.ivaWithheld > 0 ||
		purchase.isrWithheld > 0
	);
}

function isInPeriod(date: string, period: TaxPeriod, reference: string) {
	if (period === "historic") return true;
	if (period === "month") return date.slice(0, 7) === reference.slice(0, 7);
	return date.slice(0, 4) === reference.slice(0, 4);
}

export function filterTaxPurchases(
	purchases: TaxPurchase[],
	period: TaxPeriod,
	today = new Date(),
) {
	const reference = toIsoDate(today);

	return purchases
		.filter(hasTaxes)
		.filter((purchase) => isInPeriod(purchase.date, period, reference))
		.sort((a, b) => b.date.localeCompare(a.date));
}
