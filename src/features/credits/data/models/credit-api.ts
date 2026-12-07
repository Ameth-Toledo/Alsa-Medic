export interface CreditInstallmentApi {
	number: number;
	due_date: string;
	amount: number;
	principal: number;
	interest: number;
	balance: number;
}

export interface CreditPaymentApi {
	id: string;
	date: string;
	amount: number;
	principal: number;
	interest: number;
	method: "Transferencia" | "Efectivo" | "Tarjeta" | "Cheque";
	note?: string | null;
}

export interface CreditApi {
	id: string;
	number: number;
	folio: string;
	creditor: string;
	calculation_method: "rate" | "fixed";
	amount: number;
	annual_rate: number;
	term_months: number;
	installment: number;
	total_to_pay: number;
	total_interest: number;
	date: string;
	notes?: string | null;
	schedule: CreditInstallmentApi[];
	payments: CreditPaymentApi[];
}
