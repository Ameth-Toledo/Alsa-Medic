import type { TaxPeriod } from "../../domain/models/tax-period";

export interface TaxPeriodOption {
	value: TaxPeriod;
	label: string;
}

export const taxPeriodOptions: TaxPeriodOption[] = [
	{ value: "historic", label: "Histórico" },
	{ value: "month", label: "Este mes" },
	{ value: "year", label: "Este año" },
];
