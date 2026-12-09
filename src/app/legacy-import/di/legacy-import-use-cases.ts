import { localStorageMigrationTarget } from "../data/local-storage-migration-target";
import { AnalyzeLegacyBackupUseCase } from "../domain/use-cases/analyze-legacy-backup";
import { ApplyMigrationUseCase } from "../domain/use-cases/apply-migration";
import { BuildDatabaseSeedUseCase } from "../domain/use-cases/build-database-seed-from-text";
import { ExportCurrentBackupUseCase } from "../domain/use-cases/export-current-backup";

export const analyzeLegacyBackupUseCase = new AnalyzeLegacyBackupUseCase();
export const exportCurrentBackupUseCase = new ExportCurrentBackupUseCase(localStorageMigrationTarget);
export const applyMigrationUseCase = new ApplyMigrationUseCase(localStorageMigrationTarget);
export const buildDatabaseSeedUseCase = new BuildDatabaseSeedUseCase();
