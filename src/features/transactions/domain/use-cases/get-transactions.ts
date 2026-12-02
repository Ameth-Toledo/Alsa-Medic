import type { Transaction } from "../models/transaction";
import type { TransactionRepository } from "../repositories/transaction-repository";
import { sortTransactions } from "../sort-transactions";

export class GetTransactionsUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	execute(): Transaction[] {
		return sortTransactions(this.repository.getTransactions());
	}
}
