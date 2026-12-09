import { buildDatabaseSeed } from "../build-database-seed";
import type { DatabaseSeed } from "../models/database-seed";
import { parseLegacyBackup } from "../parse-legacy-backup";

export class BuildDatabaseSeedUseCase {
	/** `generatedOn` es la fecha (AAAA-MM-DD) que se escribe en el encabezado del script. */
	execute(text: string, generatedOn: string): DatabaseSeed {
		return buildDatabaseSeed(parseLegacyBackup(text), generatedOn);
	}
}
