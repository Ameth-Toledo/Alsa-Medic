import type { SalePaymentMethod } from "./sale-payment-method";

export interface SalePayment {
	id: string;
	date: string;
	amount: number;
	method: SalePaymentMethod;
	reference?: string;
	note?: string;
	/** Proyecto al que se asignó el ingreso del abono. */
	projectId?: string;
	project?: string;
}
