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
			folio: sale.folio,
			date: sale.date,
			client: sale.client,
			projectName: sale.project,
			total: sale.total,
			paid: sale.paid,
			balance: this.getBalance(sale),
		}));
	}

	renameProjectSales(currentName: string, nextName: string) {
		this.source
			.getSales()
			.filter((sale) => isProjectSale(currentName, sale.project))
			.forEach((sale) => this.source.saveSale({ ...sale, project: nextName }));
	}

	clearProjectSales(projectName: string) {
		this.source
			.getSales()
			.filter((sale) => isProjectSale(projectName, sale.project))
			.forEach((sale) => this.source.saveSale({ ...sale, project: undefined }));
	}
}
