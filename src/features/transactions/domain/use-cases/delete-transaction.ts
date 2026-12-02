import type { Transaction } from "../models/transaction";
import type { TransactionRepository } from "../repositories/transaction-repository";

export class DeleteTransactionUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	execute(transaction: Transaction) {
		if (transaction.automatic) {
			throw new Error("Los movimientos automáticos no se eliminan.");
		}

		this.repository.deleteTransaction(transaction.id);
	}
}
