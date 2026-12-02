import type { CreditCalculationMethod } from "./credit-calculation-method";
import type { CreditInstallment } from "./credit-installment";
import type { CreditPayment } from "./credit-payment";

export interface Credit {
	id: string;
	number: number;
	folio: string;
	creditor: string;
	calculationMethod: CreditCalculationMethod;
	amount: number;
	annualRate: number;
	termMonths: number;
	installment: number;
	totalToPay: number;
	totalInterest: number;
	date: string;
	notes?: string;
	schedule: CreditInstallment[];
	payments: CreditPayment[];
}
