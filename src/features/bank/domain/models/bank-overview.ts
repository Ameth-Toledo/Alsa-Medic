import type { BankMovement } from "./bank-movement";
import type { CashTotals } from "./cash-totals";
import type { MonthlyCashFlow } from "./monthly-cash-flow";

export interface BankOverview {
	totals: CashTotals;
	creditIncome: number;
	creditPayments: number;
	cashFlow: MonthlyCashFlow[];
	/** Los más recientes primero. */
	recent: BankMovement[];
}
