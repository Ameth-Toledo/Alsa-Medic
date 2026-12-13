"use client";

import { getProjectOptionsUseCase } from "../../../projects/di/project-use-cases";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import {
	deleteTransactionUseCase,
	getLedgerTransactionsUseCase,
	saveTransactionUseCase,
} from "../../di/transaction-use-cases";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionForm } from "../../domain/models/transaction-form";

async function loadLedger() {
	const [ledger, projects] = await Promise.all([
		getLedgerTransactionsUseCase.execute(),
		getProjectOptionsUseCase.execute(),
	]);

	return { ...ledger, projects };
}

/** Carga el libro de movimientos y expone guardar y eliminar. */
export function useLedger() {
	const { data, error, isLoading, reload, retry } = useRemoteData(loadLedger, "No se pudieron cargar los movimientos.");

	/** Lanza el error de la API para que el formulario lo muestre. */
	const saveTransaction = async (form: TransactionForm, current?: Transaction) => {
		await saveTransactionUseCase.execute(form, current);
		await reload();
	};

	const deleteTransaction = async (transaction: Transaction) => {
		await deleteTransactionUseCase.execute(transaction);
		await reload();
	};

	return { data, error, isLoading, retry, reload, saveTransaction, deleteTransaction };
}
