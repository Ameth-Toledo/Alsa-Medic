import type { ReportsSourceRepository } from "../../domain/repositories/reports-source-repository";
import type { ReportsSourceDependencies } from "../models/reports-source-dependencies";
import { buildReportMovements } from "./build-report-movements";
import { getInventoryValue } from "./get-inventory-value";
import { getProjectExpenses } from "./get-project-expenses";
import { getSaleCollected } from "./get-sale-collected";

export class LocalReportsSourceRepository implements ReportsSourceRepository {
	constructor(private readonly dependencies: ReportsSourceDependencies) {}

	getSource() {
		const sales = this.dependencies.getSales();
		const projects = this.dependencies.getProjects();
		const products = this.dependencies.getInventoryProducts();
		const inventoryMovements = this.dependencies.getInventoryMovements();
		const supplierPayments = this.dependencies.getSupplierPayments();
		const creditMovements = this.dependencies.getCreditMovements();

		return {
			businessName: this.dependencies.getBusinessName(),
			sales: sales.map((sale) => ({
				folio: sale.folio,
				date: sale.date,
				total: sale.total,
				collected: getSaleCollected(sale),
				project: sale.project,
			})),
			movements: buildReportMovements(
				sales,
				supplierPayments,
				creditMovements,
			),
			projects: projects.map((project) => ({
				id: project.id,
				number: project.number,
				name: project.name,
				kind: project.kind,
			})),
			projectExpenses: getProjectExpenses(products, inventoryMovements),
			receivables: this.dependencies.getReceivables(),
			payables: this.dependencies.getPayables(),
			inventoryValue: getInventoryValue(products),
		};
	}
}
