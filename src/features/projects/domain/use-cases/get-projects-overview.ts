import { getProjectFigures } from "../get-project-figures";
import { getProjectsSummary } from "../get-projects-summary";
import type { ProjectsOverview } from "../models/projects-overview";
import type { ProjectClientsPort } from "../repositories/project-clients-port";
import type { ProjectRepository } from "../repositories/project-repository";
import type { ProjectSalesPort } from "../repositories/project-sales-port";

export class GetProjectsOverviewUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: ProjectSalesPort,
		private readonly clients: ProjectClientsPort,
	) {}

	async execute(): Promise<ProjectsOverview> {
		const [loaded, sales, clients] = await Promise.all([
			this.repository.getProjects(),
			this.sales.getSales(),
			this.clients.getClients(),
		]);
		const projects = [...loaded].sort((a, b) => a.number - b.number);
		const figures = Object.fromEntries(projects.map((project) => [project.id, getProjectFigures(project, sales)]));

		return { projects, figures, summary: getProjectsSummary(projects, figures), clients };
	}
}
