import { isProjectSale } from "../../domain/is-project-sale";
import type { ProjectSale } from "../../domain/models/project-sale";
import type { ProjectSalesPort } from "../../domain/repositories/project-sales-port";
import type { SaleRecord } from "../models/sale-record";
import type { SalesSource } from "../models/sales-source";

export class ProjectSalesAdapter<T extends SaleRecord> implements ProjectSalesPort {
	constructor(
		private readonly source: SalesSource<T>,
		private readonly getBalance: (sale: T) => number,
	) {}

	getSales(): ProjectSale[] {
		return this.source.getSales().map((sale) => ({
			projectName: sale.project,
			total: sale.total,
			balance: this.getBalance(sale),
		}));
	}

	renameProjectSales(currentName: string, nextName: string) {
		this.source
			.getSales()
			.filter((sale) => isProjectSale(currentName, sale.project))
			.forEach((sale) => this.source.saveSale({ ...sale, project: nextName }));
	}
}
