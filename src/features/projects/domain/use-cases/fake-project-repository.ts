import type { Project } from "../models/project";
import type { ProjectInput } from "../models/project-input";
import type { ProjectRepository } from "../repositories/project-repository";

/** Repositorio falso para pruebas: guarda en memoria y anota las llamadas de escritura. */
export function createFakeProjectRepository(projects: Project[] = []) {
	const calls: string[] = [];
	const repository: ProjectRepository = {
		getProjects: async () => projects,
		getProject: async (id) => projects.find((project) => project.id === id),
		createProject: async (input: ProjectInput) => {
			calls.push(`crear ${input.name}`);
			return { id: "nuevo", number: projects.length + 1, createdAt: "2026-12-06", ...input };
		},
		updateProject: async (id, input: ProjectInput) => {
			calls.push(`actualizar ${id} ${input.name}`);
			return { id, number: 1, createdAt: "2026-11-28", ...input };
		},
		deleteProject: async (id) => {
			calls.push(`eliminar ${id}`);
		},
	};

	return { repository, calls };
}
