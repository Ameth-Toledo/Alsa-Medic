import type { Transaction } from "../models/transaction";

export interface TransactionRepository {
	getTransactions(): Transaction[];
	saveTransaction(transaction: Transaction): void;
	deleteTransaction(id: string): void;
}
