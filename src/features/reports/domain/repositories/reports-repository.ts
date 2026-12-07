import type { ReportsOverview } from "../models/reports-overview";

export interface ReportsRepository {
	/** `today` (AAAA-MM-DD) fija cuál es el mes actual del flujo mensual. */
	getReports(today: string): Promise<ReportsOverview>;
}
