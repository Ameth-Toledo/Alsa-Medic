import type { TransactionType } from "../../domain/models/transaction-type";

export interface TransactionTypeOption {
	value: TransactionType;
	label: string;
}

export const transactionTypeOptions: TransactionTypeOption[] = [
	{ value: "Ingreso", label: "↑ Ingreso" },
	{ value: "Egreso", label: "↓ Egreso" },
];
