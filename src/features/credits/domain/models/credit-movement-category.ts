export const creditMovementCategories = [
	"Crédito recibido",
	"Pago de crédito",
] as const;

export type CreditMovementCategory =
	(typeof creditMovementCategories)[number];
