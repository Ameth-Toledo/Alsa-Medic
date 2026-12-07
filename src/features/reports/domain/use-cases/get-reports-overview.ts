import { toIsoDate } from "../../../../core/lib/format-date";
import type { ReportsOverview } from "../models/reports-overview";
import type { ReportsRepository } from "../repositories/reports-repository";

export class GetReportsOverviewUseCase {
	constructor(private readonly repository: ReportsRepository) {}

	/** El estado de resultados, la posición y el flujo los calcula la API a partir del libro. */
	execute(today: Date): Promise<ReportsOverview> {
		return this.repository.getReports(toIsoDate(today));
	}
}
