/** Crédito que se da de alta desde el libro; la API genera su ingreso y su amortización. */
export interface CreditRequest {
	lender: string;
	amount: number;
	date: string;
	annualRate: number;
	termMonths: number;
}
