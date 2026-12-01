import { normalizeText } from "../../../core/lib/text";
import type { Project } from "./models/project";
import type { ProjectFilters } from "./models/project-filters";

export function filterProjects(projects: Project[], filters: ProjectFilters) {
	const query = normalizeText(filters.query);

	return projects.filter(
		(project) =>
			(!query ||
				normalizeText(`${project.name} ${project.client ?? ""}`).includes(
					query,
				)) &&
			(filters.kind === "Todos" || project.kind === filters.kind) &&
			(!filters.status || project.status === filters.status),
	);
}
