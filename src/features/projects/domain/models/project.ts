import type { ProjectKind } from "./project-kind";
import type { ProjectStatus } from "./project-status";

export interface Project {
	id: string;
	number: number;
	name: string;
	kind: ProjectKind;
	status: ProjectStatus;
	client?: string;
	incomeGoal: number;
	startDate?: string;
	targetDate?: string;
	notes?: string;
	createdAt: string;
}
