import type { SaleRepository } from "../../../sales/domain/repositories/sale-repository";
import type { TransactionRepository } from "../../../transactions/domain/repositories/transaction-repository";
import type { Project } from "../models/project";
import { isProjectSale } from "../project-rules";
import type { ProjectRepository } from "../repositories/project-repository";

export class DeleteProjectUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: SaleRepository,
		private readonly transactions: TransactionRepository,
	) {}

	/** Las ventas y los movimientos se conservan, ya sin proyecto. */
	execute(project: Project) {
		this.sales
			.getSales()
			.filter((sale) => isProjectSale(project, sale))
			.forEach((sale) => this.sales.saveSale({ ...sale, project: undefined }));

		this.transactions
			.getTransactions()
			.filter((item) => item.projectId === project.id)
			.forEach((item) =>
				this.transactions.saveTransaction({ ...item, projectId: undefined }),
			);

		this.repository.deleteProject(project.id);
	}
}
