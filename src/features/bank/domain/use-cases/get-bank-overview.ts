import { getCashTotals } from "../get-cash-totals";
import { getMonthlyCashFlow } from "../get-monthly-cash-flow";
import type { BankOverview } from "../models/bank-overview";
import { creditCategories } from "../models/credit-categories";
import type { BankLedgerPort } from "../repositories/bank-ledger-port";
import { sumMovements } from "../sum-movements";

const RECENT_LIMIT = 10;

export class GetBankOverviewUseCase {
	constructor(private readonly ledger: BankLedgerPort) {}

	execute(today: Date): BankOverview {
		const movements = this.ledger.getMovements();
		const byCategory = (category: string) =>
			sumMovements(movements.filter((item) => item.category === category));

		return {
			totals: getCashTotals(movements),
			creditIncome: byCategory(creditCategories.income),
			creditPayments: byCategory(creditCategories.payment),
			cashFlow: getMonthlyCashFlow(movements, today),
			recent: [...movements]
				.sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number)
				.slice(0, RECENT_LIMIT),
		};
	}
}
