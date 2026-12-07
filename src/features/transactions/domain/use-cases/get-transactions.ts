import { sortTransactions } from "../sort-transactions";
import type { Transaction } from "../models/transaction";
import type { TransactionRepository } from "../repositories/transaction-repository";

export class GetTransactionsUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	async execute(): Promise<Transaction[]> {
		return sortTransactions(await this.repository.getTransactions());
	}
}
