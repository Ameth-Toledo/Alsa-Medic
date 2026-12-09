import type { LegacyBackup } from "./legacy-backup";
import type { MigrationCount } from "./migration-count";

export interface DatabaseSeed {
	/** Script SQL listo para ejecutarse. */
	sql: string;
	report: { cleanups: MigrationCount[]; warnings: string[] };
	/** Respaldo ya limpio del que salió el script (para pruebas y revisión). */
	backup: LegacyBackup;
}
