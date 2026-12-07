import type { TransactionCategory } from "../models/transaction-category";
import type { TransactionRepository } from "../repositories/transaction-repository";

export class GetTransactionCategoriesUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	execute(): Promise<TransactionCategory[]> {
		return this.repository.getCategories();
	}
}
