import { getProjectDetailFigures } from "../get-project-detail-figures";
import { isProjectMovement } from "../is-project-movement";
import { isProjectSale } from "../is-project-sale";
import type { ProjectDetail } from "../models/project-detail";
import type { ProjectClientsPort } from "../repositories/project-clients-port";
import type { ProjectLedgerPort } from "../repositories/project-ledger-port";
import type { ProjectRepository } from "../repositories/project-repository";
import type { ProjectSalesPort } from "../repositories/project-sales-port";

export class GetProjectDetailUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: ProjectSalesPort,
		private readonly ledger: ProjectLedgerPort,
		private readonly clients: ProjectClientsPort,
	) {}

	/** `undefined` si el proyecto no existe. */
	async execute(id: string): Promise<ProjectDetail | undefined> {
		const project = await this.repository.getProject(id);
		if (!project) return undefined;

		const [projects, allSales, allMovements, clients] = await Promise.all([
			this.repository.getProjects(),
			this.sales.getSales(),
			this.ledger.getMovements(project.id),
			this.clients.getClients(),
		]);
		const sales = allSales
			.filter((sale) => isProjectSale(project, sale))
			.sort((a, b) => b.date.localeCompare(a.date) || b.folio.localeCompare(a.folio));
		const movements = allMovements
			.filter((item) => isProjectMovement(project, item))
			.sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

		return {
			project,
			projects,
			clients,
			sales,
			movements,
			figures: getProjectDetailFigures(project, sales, movements),
		};
	}
}
