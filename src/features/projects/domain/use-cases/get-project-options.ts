import type { ProjectOption } from "../models/project-option";
import type { ProjectRepository } from "../repositories/project-repository";

/** Proyectos para elegir desde otros módulos. */
export class GetProjectOptionsUseCase {
	constructor(private readonly repository: ProjectRepository) {}

	async execute(): Promise<ProjectOption[]> {
		const projects = await this.repository.getProjects();

		return [...projects].sort((a, b) => a.number - b.number).map(({ id, name }) => ({ id, name }));
	}
}
