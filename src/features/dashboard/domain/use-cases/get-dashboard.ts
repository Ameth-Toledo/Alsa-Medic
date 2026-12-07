import { toIsoDate } from "../../../../core/lib/format-date";
import type { DashboardOverview } from "../models/dashboard-overview";
import type { DashboardRepository } from "../repositories/dashboard-repository";

export class GetDashboardUseCase {
	constructor(private readonly repository: DashboardRepository) {}

	/** Todo el tablero sale de una sola consulta, para que sus tarjetas coincidan entre sí. */
	execute(today = new Date()): Promise<DashboardOverview> {
		return this.repository.getDashboard(toIsoDate(today));
	}
}
