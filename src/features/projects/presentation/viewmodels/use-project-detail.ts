"use client";

import { createSaleUseCase, getSalesUseCase } from "../../../sales/di/sale-use-cases";
import type { CreateSaleInput } from "../../../sales/domain/models/create-sale-input";
import { getSaleFormOptions } from "../../../sales/presentation/viewmodels/use-sale-form-options";
import {
	getTransactionsUseCase,
	saveTransactionUseCase,
} from "../../../transactions/di/transaction-use-cases";
import type { TransactionForm } from "../../../transactions/domain/models/transaction-form";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	deleteProjectUseCase,
	getProjectsUseCase,
	saveProjectUseCase,
} from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";

function loadProjectDetail() {
	return {
		projects: getProjectsUseCase.execute(),
		sales: getSalesUseCase.execute(),
		transactions: getTransactionsUseCase.execute(),
		clients: getSaleFormOptions().clients.map((client) => client.name),
	};
}

export function useProjectDetail() {
	const { data, error, isLoading, reload } = useLocalData(
		loadProjectDetail,
		"No se pudo cargar el proyecto.",
	);

	const saveProject = (form: ProjectForm, current?: Project) => {
		saveProjectUseCase.execute(form, current);
		reload();
	};

	const deleteProject = (project: Project) => {
		deleteProjectUseCase.execute(project);
	};

	const createSale = (input: CreateSaleInput) => {
		createSaleUseCase.execute(input);
		reload();
	};

	const saveTransaction = (form: TransactionForm) => {
		saveTransactionUseCase.execute(form);
		reload();
	};

	return {
		data,
		error,
		isLoading,
		reload,
		saveProject,
		deleteProject,
		createSale,
		saveTransaction,
	};
}
