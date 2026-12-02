import type { Project } from "../models/project";
import type { ProjectLedgerPort } from "../repositories/project-ledger-port";
import type { ProjectRepository } from "../repositories/project-repository";
import type { ProjectSalesPort } from "../repositories/project-sales-port";

export class DeleteProjectUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: ProjectSalesPort,
		private readonly ledger: ProjectLedgerPort,
	) {}

	/** Las ventas y los movimientos se conservan, ya sin proyecto. */
	execute(project: Project) {
		this.sales.clearProjectSales(project.name);
		this.ledger.unlinkProject(project.id, project.name);
		this.repository.deleteProject(project.id);
	}
}
