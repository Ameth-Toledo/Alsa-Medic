"use client";

import { getProjectsUseCase } from "../../../projects/di/project-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	getTransactionsUseCase,
	saveTransactionUseCase,
} from "../../di/transaction-use-cases";
import type { TransactionForm } from "../../domain/models/transaction-form";

function loadTransactions() {
	return {
		transactions: getTransactionsUseCase.execute(),
		projects: getProjectsUseCase.execute(),
	};
}

export function useTransactions() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadTransactions,
		"No se pudieron cargar los movimientos.",
	);

	const saveTransaction = (form: TransactionForm) => {
		saveTransactionUseCase.execute(form);
		reload();
	};

	return { data, error, isLoading, retry, saveTransaction };
}
