"use client";

import { getSaleFormOptionsUseCase } from "../../../sales/di/sale-form-options-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	getProjectsOverviewUseCase,
	saveProjectUseCase,
} from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";

function loadProjects() {
	return {
		...getProjectsOverviewUseCase.execute(),
		clients: getSaleFormOptionsUseCase.execute().clients.map((client) => client.name),
	};
}

/** Datos de Proyectos: carga y guardado. */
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
