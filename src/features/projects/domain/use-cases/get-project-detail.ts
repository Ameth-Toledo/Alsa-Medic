import { getProjectDetailFigures } from "../get-project-detail-figures";
import { isProjectMovement } from "../is-project-movement";
import { isProjectSale } from "../is-project-sale";
import type { ProjectDetail } from "../models/project-detail";
import type { ProjectLedgerPort } from "../repositories/project-ledger-port";
import type { ProjectRepository } from "../repositories/project-repository";
import type { ProjectSalesPort } from "../repositories/project-sales-port";

export class GetProjectDetailUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: ProjectSalesPort,
		private readonly ledger: ProjectLedgerPort,
	) {}

	/** `undefined` si el proyecto no existe. */
	execute(id: string): ProjectDetail | undefined {
		const projects = this.repository.getProjects();
		const project = projects.find((item) => item.id === id);
		if (!project) return undefined;

		const sales = this.sales
			.getSales()
			.filter((sale) => isProjectSale(project.name, sale.projectName))
			.sort((a, b) => b.date.localeCompare(a.date) || b.folio.localeCompare(a.folio));
		const movements = this.ledger
			.getMovements()
			.filter((item) => isProjectMovement(project, item))
			.sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

		return {
			project,
			projects,
			sales,
			movements,
			figures: getProjectDetailFigures(project, sales, movements),
		};
	}
}
