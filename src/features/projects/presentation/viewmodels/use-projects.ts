"use client";

import { getSaleFormOptionsUseCase } from "../../../sales/di/sale-form-options-use-cases";
import { getSalesUseCase } from "../../../sales/di/sale-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import { getProjectsUseCase, saveProjectUseCase } from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";

function loadProjects() {
	return {
		projects: getProjectsUseCase.execute(),
		sales: getSalesUseCase.execute(),
		clients: getSaleFormOptionsUseCase.execute().clients.map((client) => client.name),
	};
}

export function useProjects() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadProjects,
		"No se pudieron cargar los proyectos.",
	);

	const saveProject = (form: ProjectForm, current?: Project) => {
		saveProjectUseCase.execute(form, current);
		reload();
	};

	return { data, error, isLoading, retry, saveProject };
}
