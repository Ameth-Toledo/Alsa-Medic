import type { ProjectKind } from "./project-kind";
import type { ProjectStatus } from "./project-status";

/** Valores tal como se capturan en el formulario. */
export interface ProjectForm {
	name: string;
	kind: ProjectKind | "";
	status: ProjectStatus;
	client: string;
	incomeGoal: string;
	startDate: string;
	targetDate: string;
	notes: string;
}
