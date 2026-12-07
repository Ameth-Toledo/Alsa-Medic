import type { Project } from "../models/project";
import type { ProjectRepository } from "../repositories/project-repository";

export class DeleteProjectUseCase {
	constructor(private readonly repository: ProjectRepository) {}

	/** Las ventas, productos y movimientos se conservan, ya sin proyecto (lo garantiza la base de datos). */
	execute(project: Project): Promise<void> {
		return this.repository.deleteProject(project.id);
	}
}
