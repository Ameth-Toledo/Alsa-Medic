import type { PaymentMethod } from "./payment-method";

export interface PaymentInput {
	amount: number;
	date: string;
	method: PaymentMethod;
	reference?: string;
}
