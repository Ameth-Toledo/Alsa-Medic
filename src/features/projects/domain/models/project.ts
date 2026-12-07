import type { ProjectKind } from "./project-kind";
import type { ProjectStatus } from "./project-status";

export interface Project {
	id: string;
	number: number;
	name: string;
	kind: ProjectKind;
	status: ProjectStatus;
	/** Nombre del cliente principal, para mostrarlo. */
	client?: string;
	clientId?: string;
	incomeGoal: number;
	startDate?: string;
	targetDate?: string;
	notes?: string;
	createdAt: string;
}
