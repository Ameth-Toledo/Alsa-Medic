import type { CreditCalculationMethod } from "./credit-calculation-method";

export interface CreditForm {
	creditor: string;
	calculationMethod: CreditCalculationMethod;
	amount: string;
	annualRate: string;
	fixedTotal: string;
	termMonths: string;
	date: string;
	notes: string;
}
