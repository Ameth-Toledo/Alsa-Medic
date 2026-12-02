import type { ProjectKind } from "./project-kind";
import type { ProjectKindSummary } from "./project-kind-summary";

export interface ProjectsSummary {
	total: number;
	active: number;
	byKind: Record<ProjectKind, ProjectKindSummary>;
}
