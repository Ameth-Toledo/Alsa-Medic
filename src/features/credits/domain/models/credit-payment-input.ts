import type { CreditPaymentMethod } from "./credit-payment-method";

export interface CreditPaymentInput {
	amount: number;
	date: string;
	method: CreditPaymentMethod;
	note?: string;
}
