export const paymentMethods = [
	"Transferencia",
	"Efectivo",
	"Tarjeta",
	"Cheque",
] as const;

export type PaymentMethod = (typeof paymentMethods)[number];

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
