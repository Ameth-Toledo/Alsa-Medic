"use client";

import { useState } from "react";
import { getInitials } from "../../../../core/lib/text";
import { filterProjects } from "../../domain/filter-projects";
import { formatProjectCode } from "../../domain/format-project-code";
import type { Project } from "../../domain/models/project";
import type { ProjectFilters } from "../../domain/models/project-filters";
import type { ProjectModalState } from "../models/project-modal-state";
import type { ProjectRow } from "../models/project-row";
import { useProjects } from "./use-projects";

const emptyFilters: ProjectFilters = { query: "", kind: "Todos", status: "" };

/** Estado de la pantalla: filtros, modal y filas listas para pintar. */
export function useProjectsView() {
	const { data, error, isLoading, retry, saveProject } = useProjects();
	const [filters, setFilters] = useState(emptyFilters);
	const [modal, setModal] = useState<ProjectModalState>(null);

	const rows: ProjectRow[] = data
		? filterProjects(data.projects, filters).map((project) => ({
				...data.figures[project.id],
				project,
				code: formatProjectCode(project.number),
				initials: getInitials(project.name),
			}))
		: [];

	return {
		data,
		error,
		isLoading,
		retry,
		saveProject,
		filters,
		rows,
		modal,
		updateFilters: (patch: Partial<ProjectFilters>) =>
			setFilters((current) => ({ ...current, ...patch })),
		clearFilters: () => setFilters(emptyFilters),
		openCreate: () => setModal({}),
		openEdit: (project: Project) => setModal({ project }),
		closeModal: () => setModal(null),
	};
}
