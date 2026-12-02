import type { TransactionForm } from "./transaction-form";

export type TransactionFormErrors = Partial<
	Record<keyof TransactionForm, string>
>;
