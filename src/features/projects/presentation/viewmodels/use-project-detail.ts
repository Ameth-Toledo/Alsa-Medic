"use client";

import { useCallback } from "react";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { deleteProjectUseCase, getProjectDetailUseCase, saveProjectUseCase } from "../../di/project-use-cases";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";
import type { ProjectDetailData } from "../models/project-detail-data";

/** Datos del detalle de un proyecto: carga, edición y eliminación. */
export function useProjectDetail(projectId: string | null | undefined) {
	const load = useCallback(async (): Promise<ProjectDetailData> => {
		return { detail: projectId ? await getProjectDetailUseCase.execute(projectId) : undefined };
	}, [projectId]);

	const { data, error, isLoading, reload, retry } = useRemoteData(load, "No se pudo cargar el proyecto.");

	const saveProject = async (form: ProjectForm, current?: Project) => {
		await saveProjectUseCase.execute(form, current);
		await reload();
	};

	const deleteProject = (project: Project) => deleteProjectUseCase.execute(project);

	return { data, error, isLoading, reload, retry, saveProject, deleteProject };
}
