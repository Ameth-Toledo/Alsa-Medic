import type { MigrationData } from "./migration-data";
import type { MigrationReport } from "./migration-report";

export interface MigrationPlan {
	data: MigrationData;
	report: MigrationReport;
}
