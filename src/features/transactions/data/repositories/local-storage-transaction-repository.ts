import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionRepository } from "../../domain/repositories/transaction-repository";
import { seedTransactions } from "../constants/seed-transactions";
import { readSaleIncomeTransactions } from "./local-storage-sale-income-source";

const collection = createLocalStorageCollection<Transaction>(
	"alsa-medic-transactions",
	seedTransactions,
);

export const localStorageTransactionRepository: TransactionRepository = {
	getTransactions: () => [...collection.read(), ...readSaleIncomeTransactions()],

	deleteTransaction: (id) => {
		collection.write(collection.read().filter((item) => item.id !== id));
	},

	saveTransaction: (transaction) => {
		const items = collection.read();
		const exists = items.some((item) => item.id === transaction.id);
		collection.write(
			exists
				? items.map((item) => (item.id === transaction.id ? transaction : item))
				: [...items, transaction],
		);
	},
};
