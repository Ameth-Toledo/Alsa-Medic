import { getCreditFigures } from "../get-credit-figures";
import { getCreditsSummary } from "../get-credits-summary";
import type { CreditsOverview } from "../models/credits-overview";
import type { CreditRepository } from "../repositories/credit-repository";

export class GetCreditsOverviewUseCase {
	constructor(private readonly repository: CreditRepository) {}

	execute(): CreditsOverview {
		const credits = [...this.repository.getCredits()].sort(
			(a, b) => b.number - a.number,
		);
		const figures = Object.fromEntries(
			credits.map((credit) => [credit.id, getCreditFigures(credit)]),
		);

		return {
			credits,
			figures,
			summary: getCreditsSummary(Object.values(figures)),
		};
	}
}
