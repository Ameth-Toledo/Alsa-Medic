export const creditPaymentMethods = [
	"Transferencia",
	"Efectivo",
	"Tarjeta",
	"Cheque",
] as const;

export type CreditPaymentMethod = (typeof creditPaymentMethods)[number];
