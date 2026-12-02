import { getCategoryBreakdown } from "../get-category-breakdown";
import { getFinancialPosition } from "../get-financial-position";
import { getFlowAxisTicks } from "../get-flow-axis-ticks";
import { getIncomeStatement } from "../get-income-statement";
import { getMonthlyFlow } from "../get-monthly-flow";
import { getProjectPerformance } from "../get-project-performance";
import type { ReportsOverview } from "../models/reports-overview";
import type { ReportsSourceRepository } from "../repositories/reports-source-repository";

export class GetReportsOverviewUseCase {
	constructor(private readonly repository: ReportsSourceRepository) {}

	execute(today = new Date()): ReportsOverview {
		const source = this.repository.getSource();
		const monthlyFlow = getMonthlyFlow(source.movements, today);
		const flowMaximum = Math.max(
			0,
			...monthlyFlow.flatMap((point) => [point.income, point.expenses]),
		);

		return {
			businessName: source.businessName,
			incomeStatement: getIncomeStatement(source.movements),
			financialPosition: getFinancialPosition(
				source.receivables,
				source.payables,
				source.inventoryValue,
			),
			monthlyFlow,
			flowTicks: getFlowAxisTicks(flowMaximum),
			incomeCategories: getCategoryBreakdown(source.movements, "Ingreso"),
			expenseCategories: getCategoryBreakdown(source.movements, "Egreso"),
			projectPerformance: getProjectPerformance(
				source.projects,
				source.sales,
				source.projectExpenses,
			),
		};
	}
}
