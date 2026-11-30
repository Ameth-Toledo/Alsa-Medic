import type { PeriodFilter } from "./period-filter";
import type { TransactionType } from "./transaction-type";

export interface TransactionFilters {
	type: TransactionType | "Todos";
	period: PeriodFilter;
	category: string;
	projectId: string;
}
