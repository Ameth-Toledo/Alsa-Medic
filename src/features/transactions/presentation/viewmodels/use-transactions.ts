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
import { linkProjectsByName } from "../../domain/link-projects-by-name";

function loadTransactions() {
	const projects = getProjectsUseCase.execute();

	return {
		transactions: linkProjectsByName(getTransactionsUseCase.execute(), projects),
		projects,
	};
}

export function useTransactions() {
	const { data, error, isLoading, reload, retry } = useLocalData(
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

	return { data, error, isLoading, reload, retry, saveTransaction, deleteTransaction };
}
