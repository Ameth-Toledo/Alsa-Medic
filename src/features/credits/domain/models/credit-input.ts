import type { CreditCalculationMethod } from "./credit-calculation-method";

/** Datos de un crédito nuevo; la API calcula cuota, intereses y tabla de pagos. */
export interface CreditInput {
	creditor: string;
	calculationMethod: CreditCalculationMethod;
	amount: number;
	/** Solo con el método "rate". */
	annualRate?: number;
	/** Solo con el método "fixed". */
	fixedTotal?: number;
	termMonths: number;
	date: string;
	notes?: string;
}
