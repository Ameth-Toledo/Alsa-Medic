import type { ProjectKind } from "./project-kind";
import type { ProjectStatus } from "./project-status";

export interface ProjectFilters {
	query: string;
	kind: ProjectKind | "Todos";
	status: ProjectStatus | "";
}
