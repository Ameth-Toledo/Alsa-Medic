import type { PaymentMethod } from "./payment-method";

export interface SupplierPayment {
	id: string;
	supplierId: string;
	date: string;
	amount: number;
	method: PaymentMethod;
	reference?: string;
	/** Egreso generado en Ingresos y Egresos. */
	transactionId?: string;
}
