import type { ProjectOption } from "../models/project-option";
import type { ProjectRepository } from "../repositories/project-repository";

/** Proyectos para elegir desde otros módulos. */
export class GetProjectOptionsUseCase {
	constructor(private readonly repository: ProjectRepository) {}

	execute(): ProjectOption[] {
		return [...this.repository.getProjects()]
			.sort((a, b) => a.number - b.number)
			.map(({ id, name }) => ({ id, name }));
	}
}
