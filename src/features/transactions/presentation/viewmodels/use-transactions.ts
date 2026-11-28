"use client";

import { getProjectsUseCase } from "../../../projects/di/project-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	deleteTransactionUseCase,
	getTransactionsUseCase,
	saveTransactionUseCase,
} from "../../di/transaction-use-cases";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionForm } from "../../domain/models/transaction-form";

function loadTransactions() {
	return {
		transactions: getTransactionsUseCase.execute(),
		projects: getProjectsUseCase.execute(),
	};
}

export function useTransactions() {
	const { data, error, isLoading, reload } = useLocalData(
		loadTransactions,
		"No se pudieron cargar los movimientos.",
	);

	const saveTransaction = (form: TransactionForm, current?: Transaction) => {
		saveTransactionUseCase.execute(form, current);
		reload();
	};

	const deleteTransaction = (transaction: Transaction) => {
		deleteTransactionUseCase.execute(transaction);
		reload();
	};

	return { data, error, isLoading, reload, saveTransaction, deleteTransaction };
}
