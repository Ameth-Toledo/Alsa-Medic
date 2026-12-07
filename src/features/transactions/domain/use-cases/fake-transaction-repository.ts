import type { Transaction } from "../models/transaction";
import type { TransactionCategory } from "../models/transaction-category";
import type { TransactionInput } from "../models/transaction-input";
import type { CreditRequest } from "../models/credit-request";
import type { CreditRequestRepository } from "../repositories/credit-request-repository";
import type { TransactionRepository } from "../repositories/transaction-repository";

/** Repositorios falsos para pruebas: guardan en memoria y anotan lo que reciben. */
export function createFakeTransactionRepositories(
	transactions: Transaction[] = [],
	categories: TransactionCategory[] = [],
) {
	const created: TransactionInput[] = [];
	const updated: { id: string; input: TransactionInput }[] = [];
	const deleted: string[] = [];
	const credits: CreditRequest[] = [];

	const repository: TransactionRepository = {
		getTransactions: async () => transactions,
		getCategories: async () => categories,
		createTransaction: async (input) => {
			created.push(input);
			return { id: "nuevo", number: 99, automatic: false, ...input };
		},
		updateTransaction: async (id, input) => {
			updated.push({ id, input });
			return { id, number: 1, automatic: false, ...input };
		},
		deleteTransaction: async (id) => {
			deleted.push(id);
		},
	};
	const creditRepository: CreditRequestRepository = {
		createCredit: async (request) => {
			credits.push(request);
		},
	};

	return { repository, creditRepository, created, updated, deleted, credits };
}
