import type { TransactionFilters } from "./models/transaction-filters";

export const emptyTransactionFilters: TransactionFilters = {
	type: "Todos",
	period: "all",
	category: "",
	projectId: "",
};
