import { roundMoney } from "../../../core/lib/round-money";
import type { CreditFigures } from "./models/credit-figures";
import type { CreditsSummary } from "./models/credits-summary";

export function getCreditsSummary(figures: CreditFigures[]): CreditsSummary {
	return {
		total: figures.length,
		active: figures.filter((item) => !item.isSettled).length,
		payable: roundMoney(
			figures.reduce((total, item) => total + item.balance, 0),
		),
		interestPaid: roundMoney(
			figures.reduce((total, item) => total + item.interestPaid, 0),
		),
	};
}
