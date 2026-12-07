import type { DashboardOverview } from "../models/dashboard-overview";

export interface DashboardRepository {
	/** `today` (AAAA-MM-DD) fija cuál es el mes actual del flujo mensual. */
	getDashboard(today: string): Promise<DashboardOverview>;
}
