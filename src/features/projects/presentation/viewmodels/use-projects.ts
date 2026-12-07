"use client";

import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getProjectsOverviewUseCase, saveProjectUseCase } from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";

function loadProjects() {
	return getProjectsOverviewUseCase.execute();
}

/** Datos de Proyectos: carga y guardado. */
export function useProjects() {
	const { data, error, isLoading, reload, retry } = useRemoteData(loadProjects, "No se pudieron cargar los proyectos.");

	/** Lanza el error de la API (por ejemplo, un nombre repetido) para que el formulario lo muestre. */
	const saveProject = async (form: ProjectForm, current?: Project) => {
		await saveProjectUseCase.execute(form, current);
		await reload();
	};

	return { data, error, isLoading, retry, saveProject };
}
