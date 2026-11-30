import type { PaymentMethod } from "./payment-method";

export interface PaymentForm {
	date: string;
	amount: string;
	method: PaymentMethod;
	reference: string;
}
