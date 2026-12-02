import { isSameName } from "../../../core/lib/text";
import { roundMoney } from "../../../core/lib/round-money";
import type { ReportProject } from "./models/report-project";
import type { ReportProjectPerformance } from "./models/report-project-performance";
import type { ReportSale } from "./models/report-sale";

export function getProjectPerformance(
	projects: ReportProject[],
	sales: ReportSale[],
	projectExpenses: Record<string, number>,
): ReportProjectPerformance[] {
	return [...projects]
		.sort((first, second) => first.number - second.number)
		.map((project) => {
			const projectSales = sales.filter((sale) =>
				isSameName(sale.project, project.name),
			);
			const billed = roundMoney(
				projectSales.reduce((sum, sale) => sum + sale.total, 0),
			);
			const collected = roundMoney(
				projectSales.reduce((sum, sale) => sum + sale.collected, 0),
			);
			const expenses = roundMoney(projectExpenses[project.id] ?? 0);

			return {
				projectId: project.id,
				number: project.number,
				name: project.name,
				kind: project.kind,
				billed,
				collected,
				expenses,
				profit: roundMoney(collected - expenses),
			};
		});
}
