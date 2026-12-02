import type { TaxPurchase } from "../models/tax-purchase";

export interface TaxPurchaseRepository {
	getTaxPurchases(): TaxPurchase[];
}
