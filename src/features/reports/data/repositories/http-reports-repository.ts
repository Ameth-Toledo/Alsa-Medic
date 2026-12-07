import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import { withQuery } from "../../../../core/http/with-query";
import type { ReportsOverview } from "../../domain/models/reports-overview";
import type { ReportsRepository } from "../../domain/repositories/reports-repository";
import type { ReportsApiResponse } from "../models/reports-api-response";

export class HttpReportsRepository implements ReportsRepository {
	constructor(private readonly http: HttpClient) {}

	async getReports(today: string): Promise<ReportsOverview> {
		const response = await this.http.get<ReportsApiResponse>(withQuery("/api/v1/reports", { today }));
		const data = unwrap(response, "No se pudieron cargar los reportes.");

		return {
			businessName: data.business_name,
			incomeStatement: {
				income: data.income_statement.income,
				expenses: data.income_statement.expenses,
				profit: data.income_statement.profit,
				margin: data.income_statement.margin,
				movementCount: data.income_statement.movement_count,
			},
			financialPosition: data.financial_position,
			monthlyFlow: data.monthly_flow.map(({ month, income, expenses }) => ({ month, income, expenses })),
			flowTicks: data.flow_ticks,
			incomeCategories: data.income_categories,
			expenseCategories: data.expense_categories,
			projectPerformance: data.project_performance.map((project) => ({
				projectId: project.project_id,
				number: project.number,
				name: project.name,
				kind: project.kind,
				billed: project.billed,
				collected: project.collected,
				expenses: project.expenses,
				profit: project.profit,
			})),
		};
	}
}
