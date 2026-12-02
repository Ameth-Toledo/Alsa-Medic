import type { PeriodFilter } from "../../domain/models/period-filter";
import type { TransactionFilters } from "../../domain/models/transaction-filters";

export const ledgerTypeOptions: { value: TransactionFilters["type"]; label: string }[] = [
	{ value: "Todos", label: "Todos" },
	{ value: "Ingreso", label: "Ingresos" },
	{ value: "Egreso", label: "Egresos" },
];

export const ledgerPeriodOptions: { value: PeriodFilter; label: string }[] = [
	{ value: "all", label: "Histórico" },
	{ value: "month", label: "Este mes" },
	{ value: "year", label: "Este año" },
];
