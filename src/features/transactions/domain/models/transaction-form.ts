import type { TransactionType } from "./transaction";

export type IncomeOrigin = "normal" | "credit";

export const creditCalculations = ["Tasa de interés anual (%)"] as const;

export interface TransactionForm {
	type: TransactionType;
	amount: string;
	date: string;
	category: string;
	projectId: string;
	concept: string;
	origin: IncomeOrigin;
	lender: string;
	calculation: string;
	annualRate: string;
	termMonths: string;
}

export type TransactionFormErrors = Partial<
	Record<keyof TransactionForm, string>
>;
