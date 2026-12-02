import { filterTaxPurchases } from "../filter-tax-purchases";
import { getTaxesTotals } from "../get-taxes-totals";
import type { TaxesOverview } from "../models/taxes-overview";
import type { TaxPeriod } from "../models/tax-period";
import type { TaxPurchaseRepository } from "../repositories/tax-purchase-repository";

export class GetTaxesOverviewUseCase {
	constructor(private readonly repository: TaxPurchaseRepository) {}

	execute(period: TaxPeriod = "historic", today = new Date()): TaxesOverview {
		const purchases = filterTaxPurchases(
			this.repository.getTaxPurchases(),
			period,
			today,
		);

		return { period, purchases, totals: getTaxesTotals(purchases) };
	}
}
