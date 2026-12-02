import type { TaxesTotals } from "./taxes-totals";
import type { TaxPeriod } from "./tax-period";
import type { TaxPurchase } from "./tax-purchase";

export interface TaxesOverview {
	period: TaxPeriod;
	purchases: TaxPurchase[];
	totals: TaxesTotals;
}
