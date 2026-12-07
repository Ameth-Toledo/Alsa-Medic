import type { BankMovement } from "./bank-movement";
import type { CashTotals } from "./cash-totals";
import type { MonthlyCashFlow } from "./monthly-cash-flow";
import type { MonthlyTrend } from "./monthly-trend";

export interface BankOverview {
	totals: CashTotals;
	creditIncome: number;
	creditPayments: number;
	/** Σ costo × existencia del inventario. */
	inventoryCost: number;
	cashFlow: MonthlyCashFlow[];
	/** Resumen del mes actual frente a los anteriores. */
	trend: MonthlyTrend;
	/** Los más recientes primero. */
	recent: BankMovement[];
}
