export const projectKinds = ["Productos", "Servicios"] as const;
export const projectStatuses = [
	"Activo",
	"Pausado",
	"Completado",
	"Cancelado",
] as const;

export type ProjectKind = (typeof projectKinds)[number];
export type ProjectStatus = (typeof projectStatuses)[number];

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
