import { toIsoDate } from "../../../../core/lib/format-date";
import type { TaxesOverview } from "../models/taxes-overview";
import type { TaxPeriod } from "../models/tax-period";
import type { TaxesRepository } from "../repositories/taxes-repository";

export class GetTaxesOverviewUseCase {
	constructor(private readonly repository: TaxesRepository) {}

	/** La API filtra por periodo y suma; aquí solo se le dice qué día es hoy para el usuario. */
	execute(period: TaxPeriod = "historic", today = new Date()): Promise<TaxesOverview> {
		return this.repository.getTaxes(period, toIsoDate(today));
	}
}
