import type { TaxesTotals } from "../../domain/models/taxes-totals";
import type { TaxPurchase } from "../../domain/models/tax-purchase";

export interface TaxesTableProps {
	purchases: TaxPurchase[];
	totals: TaxesTotals;
}
