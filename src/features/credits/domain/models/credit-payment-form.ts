import type { CreditPaymentMethod } from "./credit-payment-method";

export interface CreditPaymentForm {
	amount: string;
	date: string;
	method: CreditPaymentMethod;
	note: string;
}
