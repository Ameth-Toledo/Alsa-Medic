import type { Project } from "../models/project";
import type { ProjectInput } from "../models/project-input";

export interface ProjectRepository {
	getProjects(): Promise<Project[]>;
	/** `undefined` si el proyecto no existe. */
	getProject(id: string): Promise<Project | undefined>;
	createProject(input: ProjectInput): Promise<Project>;
	updateProject(id: string, input: ProjectInput): Promise<Project>;
	/** Las ventas, productos y movimientos del proyecto se conservan, ya sin proyecto. */
	deleteProject(id: string): Promise<void>;
}
