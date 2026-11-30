import type { IncomeOrigin } from "./income-origin";
import type { TransactionType } from "./transaction-type";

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
