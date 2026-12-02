import type { TransactionFilters } from "../../domain/models/transaction-filters";
import type { TransactionProjectOption } from "./transaction-project-option";

export interface LedgerFiltersProps {
	filters: TransactionFilters;
	categories: string[];
	projects: TransactionProjectOption[];
	hasFilters: boolean;
	canExport: boolean;
	onChange: (patch: Partial<TransactionFilters>) => void;
	onClear: () => void;
	onExport: () => void;
}
