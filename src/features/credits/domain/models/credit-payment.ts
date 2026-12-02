import type { CreditPaymentMethod } from "./credit-payment-method";

export interface CreditPayment {
	id: string;
	date: string;
	amount: number;
	principal: number;
	interest: number;
	method: CreditPaymentMethod;
	note?: string;
}
