import type { Project } from "../models/project";

export interface ProjectRepository {
	getProjects(): Project[];
	saveProject(project: Project): void;
	deleteProject(id: string): void;
}
