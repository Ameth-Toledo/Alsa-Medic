"use client";

import { getProjectOptionsUseCase } from "../../../projects/di/project-use-cases";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getTransactionCategoriesUseCase, saveTransactionUseCase } from "../../di/transaction-use-cases";
import type { TransactionForm } from "../../domain/models/transaction-form";

async function loadOptions() {
	const [projects, categories] = await Promise.all([
		getProjectOptionsUseCase.execute(),
		getTransactionCategoriesUseCase.execute(),
	]);

	return { projects, categories };
}

/** Lo necesario para registrar un movimiento desde cualquier pantalla. */
export function useTransactions() {
	const { data } = useRemoteData(loadOptions, "No se pudieron cargar los proyectos.");

	const saveTransaction = (form: TransactionForm) => saveTransactionUseCase.execute(form);

	return { projects: data?.projects ?? [], categories: data?.categories ?? [], saveTransaction };
}
