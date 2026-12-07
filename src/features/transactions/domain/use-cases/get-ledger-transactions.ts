import { sortTransactions } from "../sort-transactions";
import type { Transaction } from "../models/transaction";
import type { TransactionCategory } from "../models/transaction-category";
import type { TransactionRepository } from "../repositories/transaction-repository";

export interface Ledger {
	transactions: Transaction[];
	categories: TransactionCategory[];
}

export class GetLedgerTransactionsUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	/** Movimientos ordenados (los más recientes primero) y las categorías disponibles. */
	async execute(): Promise<Ledger> {
		const [transactions, categories] = await Promise.all([
			this.repository.getTransactions(),
			this.repository.getCategories(),
		]);

		return { transactions: sortTransactions(transactions), categories };
	}
}
