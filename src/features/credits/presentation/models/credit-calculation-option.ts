import type { CreditCalculationMethod } from "../../domain/models/credit-calculation-method";

export interface CreditCalculationOption {
	value: CreditCalculationMethod;
	label: string;
}

export const creditCalculationOptions: CreditCalculationOption[] = [
	{ value: "rate", label: "Tasa de interés anual (%)" },
	{ value: "fixed", label: "Importe fijo a devolver (monto total pactado)" },
];
