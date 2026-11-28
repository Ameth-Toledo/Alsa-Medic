import type { ProjectKind, ProjectStatus } from "./project";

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

export type ProjectFormErrors = Partial<Record<keyof ProjectForm, string>>;
