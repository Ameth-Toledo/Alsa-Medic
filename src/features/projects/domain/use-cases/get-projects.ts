import type { Project } from "../models/project";
import type { ProjectRepository } from "../repositories/project-repository";

export class GetProjectsUseCase {
	constructor(private readonly repository: ProjectRepository) {}

	execute(): Project[] {
		return [...this.repository.getProjects()].sort(
			(a, b) => a.number - b.number,
		);
	}
}
