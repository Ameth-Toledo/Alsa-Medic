import type { CreditCalculationMethod } from "./credit-calculation-method";

export interface CreditScheduleInput {
	amount: number;
	calculationMethod: CreditCalculationMethod;
	annualRate: number;
	totalToPay: number;
	installment: number;
	termMonths: number;
	date: string;
}
