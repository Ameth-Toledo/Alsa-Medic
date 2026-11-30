import type { SalePaymentMethod } from "./sale-payment-method";

export interface SalePayment {
	id: string;
	date: string;
	amount: number;
	method: SalePaymentMethod;
	reference?: string;
	note?: string;
}
