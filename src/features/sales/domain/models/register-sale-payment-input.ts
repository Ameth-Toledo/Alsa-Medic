import type { SalePaymentMethod } from "./sale-payment-method";

export interface RegisterSalePaymentInput {
	folio: string;
	amount: number;
	date: string;
	method: SalePaymentMethod;
	reference?: string;
	note?: string;
}
