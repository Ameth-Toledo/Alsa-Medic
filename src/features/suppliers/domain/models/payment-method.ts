export const paymentMethods = [
	"Transferencia",
	"Efectivo",
	"Tarjeta",
	"Cheque",
] as const;

export type PaymentMethod = (typeof paymentMethods)[number];
