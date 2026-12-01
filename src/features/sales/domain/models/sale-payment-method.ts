export const salePaymentMethods = [
	"Efectivo",
	"Transferencia",
	"Tarjeta",
	"Depósito",
	"Cheque",
	"Otro",
] as const;

export type SalePaymentMethod = (typeof salePaymentMethods)[number];
