import type { Transaction } from "../models/transaction";
import type { TransactionRepository } from "../repositories/transaction-repository";

export class DeleteTransactionUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	async execute(transaction: Transaction): Promise<void> {
		if (transaction.automatic) {
			throw new Error("Los movimientos automáticos no se eliminan.");
		}

		await this.repository.deleteTransaction(transaction.id);
	}
}
