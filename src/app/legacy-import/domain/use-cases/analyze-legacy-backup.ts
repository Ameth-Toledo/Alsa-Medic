import { buildMigrationPlan } from "../build-migration-plan";
import type { MigrationPlan } from "../models/migration-plan";
import { parseLegacyBackup } from "../parse-legacy-backup";

export class AnalyzeLegacyBackupUseCase {
	/** Solo traduce y cuenta; no guarda nada. */
	execute(text: string): MigrationPlan {
		return buildMigrationPlan(parseLegacyBackup(text));
	}
}
