import type { MigrationReport } from "../../domain/models/migration-report";

export interface LegacyImportPreviewProps {
	fileName: string;
	report: MigrationReport;
}
