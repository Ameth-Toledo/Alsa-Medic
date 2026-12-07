import type { TaxesOverview } from "../models/taxes-overview";
import type { TaxPeriod } from "../models/tax-period";

export interface TaxesRepository {
	/** `today` (AAAA-MM-DD) fija qué es «este mes» y «este año». */
	getTaxes(period: TaxPeriod, today: string): Promise<TaxesOverview>;
}
