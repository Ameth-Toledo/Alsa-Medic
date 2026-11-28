/** Pasivo que el módulo de Créditos usará para generar su amortización. */
export interface CreditRequest {
	id: string;
	transactionId: string;
	lender: string;
	amount: number;
	date: string;
	calculation: string;
	annualRate: number;
	termMonths: number;
}
