import type { ProjectFilters } from "../../domain/models/project-filters";

export interface ProjectKindOption {
	value: ProjectFilters["kind"];
	label: string;
}

export const projectKindOptions: ProjectKindOption[] = [
	{ value: "Todos", label: "Todos" },
	{ value: "Productos", label: "Productos" },
	{ value: "Servicios", label: "Servicios" },
];
