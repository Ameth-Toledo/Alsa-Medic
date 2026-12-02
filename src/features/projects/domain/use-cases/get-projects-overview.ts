import { getProjectFigures } from "../get-project-figures";
import { getProjectsSummary } from "../get-projects-summary";
import type { ProjectsOverview } from "../models/projects-overview";
import type { ProjectRepository } from "../repositories/project-repository";
import type { ProjectSalesPort } from "../repositories/project-sales-port";

export class GetProjectsOverviewUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: ProjectSalesPort,
	) {}

	execute(): ProjectsOverview {
		const projects = [...this.repository.getProjects()].sort(
			(a, b) => a.number - b.number,
		);
		const sales = this.sales.getSales();
		const figures = Object.fromEntries(
			projects.map((project) => [project.id, getProjectFigures(project, sales)]),
		);

		return { projects, figures, summary: getProjectsSummary(projects, figures) };
	}
}
