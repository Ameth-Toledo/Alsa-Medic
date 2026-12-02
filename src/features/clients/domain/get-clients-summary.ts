import { roundMoney } from "../../../core/lib/round-money";
import type { ClientFigures } from "./models/client-figures";
import type { ClientsSummary } from "./models/clients-summary";

export function getClientsSummary(figures: ClientFigures[]): ClientsSummary {
	return {
		count: figures.length,
		totalReceivable: roundMoney(
			figures.reduce((total, item) => total + item.balance, 0),
		),
		withDebt: figures.filter((item) => item.balance > 0).length,
	};
}
