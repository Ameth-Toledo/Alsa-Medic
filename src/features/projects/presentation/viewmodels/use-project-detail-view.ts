"use client";

import { useState } from "react";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import type { ProjectDetailModalState } from "../models/project-detail-modal-state";
import { useProjectDetail } from "./use-project-detail";

/** Estado de la pantalla: qué proyecto se ve y qué modal está abierta. */
export function useProjectDetailView() {
	const projectId = useQueryParam("id");
	const { data, error, isLoading, reload, retry, saveProject, deleteProject } =
		useProjectDetail(projectId);
	const [modal, setModal] = useState<ProjectDetailModalState>(null);
	const detail = data?.detail;
	useBreadcrumb("Proyectos", "/proyectos", detail?.project.name ?? null);

	return {
		detail,
		clients: detail?.clients ?? [],
		error,
		isLoading: isLoading || projectId === undefined,
		retry,
		reload,
		saveProject,
		modal,
		openModal: setModal,
		closeModal: () => setModal(null),
		confirmDelete: async () => {
			if (!detail) return;
			await deleteProject(detail.project);
			window.location.assign("/proyectos");
		},
	};
}
