"use client";

import { getSaleFormOptionsUseCase } from "../../../sales/di/sale-form-options-use-cases";
import { getSalesUseCase } from "../../../sales/di/sale-use-cases";
import { getTransactionsUseCase } from "../../../transactions/di/transaction-use-cases";
import { linkProjectsByName } from "../../../transactions/domain/link-projects-by-name";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	deleteProjectUseCase,
	getProjectsUseCase,
	saveProjectUseCase,
} from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";

function loadProjectDetail() {
	const projects = getProjectsUseCase.execute();

	return {
		projects,
		sales: getSalesUseCase.execute(),
		transactions: linkProjectsByName(getTransactionsUseCase.execute(), projects),
		clients: getSaleFormOptionsUseCase.execute().clients.map((client) => client.name),
	};
}

export function useProjectDetail() {
	const { data, error, isLoading, reload, retry } = useLocalData(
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

	return { data, error, isLoading, reload, retry, saveProject, deleteProject };
}
