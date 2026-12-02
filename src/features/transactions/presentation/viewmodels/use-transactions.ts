"use client";

import { getProjectOptionsUseCase } from "../../../projects/di/project-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import { saveTransactionUseCase } from "../../di/transaction-use-cases";
import type { TransactionForm } from "../../domain/models/transaction-form";

function loadOptions() {
	return { projects: getProjectOptionsUseCase.execute() };
}

/** Lo necesario para registrar un movimiento desde cualquier pantalla. */
export function useTransactions() {
	const { data } = useLocalData(loadOptions, "No se pudieron cargar los proyectos.");

	const saveTransaction = (form: TransactionForm) => {
		saveTransactionUseCase.execute(form);
	};

	return { projects: data?.projects ?? [], saveTransaction };
}
