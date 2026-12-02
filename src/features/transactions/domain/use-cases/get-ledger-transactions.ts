import { linkProjectsByName } from "../link-projects-by-name";
import type { Transaction } from "../models/transaction";
import type { TransactionRepository } from "../repositories/transaction-repository";
import { sortTransactions } from "../sort-transactions";

export class GetLedgerTransactionsUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	/** Movimientos ordenados y ligados a su proyecto cuando solo traen el nombre. */
	execute(projects: { id: string; name: string }[]): Transaction[] {
		return linkProjectsByName(
			sortTransactions(this.repository.getTransactions()),
			projects,
		);
	}
}
