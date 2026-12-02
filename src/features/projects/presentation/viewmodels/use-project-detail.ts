"use client";

import { useCallback } from "react";
import { getSaleFormOptionsUseCase } from "../../../sales/di/sale-form-options-use-cases";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	deleteProjectUseCase,
	getProjectDetailUseCase,
	saveProjectUseCase,
} from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";
import type { ProjectDetailData } from "../models/project-detail-data";

/** Datos del detalle de un proyecto: carga, edición y eliminación. */
export function useProjectDetail(projectId: string | null | undefined) {
	const load = useCallback((): ProjectDetailData => {
		return {
			detail: projectId ? getProjectDetailUseCase.execute(projectId) : undefined,
			clients: getSaleFormOptionsUseCase.execute().clients.map((client) => client.name),
		};
	}, [projectId]);

	const { data, error, isLoading, reload, retry } = useLocalData(
		load,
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
