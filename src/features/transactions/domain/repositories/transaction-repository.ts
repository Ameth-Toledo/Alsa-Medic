import type { Transaction } from "../models/transaction";
import type { TransactionCategory } from "../models/transaction-category";
import type { TransactionInput } from "../models/transaction-input";

export interface TransactionRepository {
	getTransactions(): Promise<Transaction[]>;
	getCategories(): Promise<TransactionCategory[]>;
	createTransaction(input: TransactionInput): Promise<Transaction>;
	updateTransaction(id: string, input: TransactionInput): Promise<Transaction>;
	deleteTransaction(id: string): Promise<void>;
}
