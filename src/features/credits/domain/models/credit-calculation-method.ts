export const creditCalculationMethods = ["rate", "fixed"] as const;

export type CreditCalculationMethod =
	(typeof creditCalculationMethods)[number];
