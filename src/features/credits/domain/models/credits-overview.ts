import type { Credit } from "./credit";
import type { CreditFigures } from "./credit-figures";
import type { CreditsSummary } from "./credits-summary";

export interface CreditsOverview {
	credits: Credit[];
	figures: Record<string, CreditFigures>;
	summary: CreditsSummary;
}
