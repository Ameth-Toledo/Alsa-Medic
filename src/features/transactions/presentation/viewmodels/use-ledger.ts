"use client";

import { getProjectOptionsUseCase } from "../../../projects/di/project-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	deleteTransactionUseCase,
	getLedgerTransactionsUseCase,
	saveTransactionUseCase,
} from "../../di/transaction-use-cases";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionForm } from "../../domain/models/transaction-form";

function loadLedger() {
	const projects = getProjectOptionsUseCase.execute();

	return { transactions: getLedgerTransactionsUseCase.execute(projects), projects };
}

/** Carga el libro de movimientos y expone guardar y eliminar. */
export function useLedger() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadLedger,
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

	return { data, error, isLoading, retry, saveTransaction, deleteTransaction };
}
