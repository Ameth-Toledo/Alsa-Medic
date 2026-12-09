import { buildCatalogSql } from "./database/build-catalog-sql";
import { buildCreditsSql } from "./database/build-credits-sql";
import { buildMovementsSql } from "./database/build-movements-sql";
import { buildPurchasesSql } from "./database/build-purchases-sql";
import { buildSalesSql } from "./database/build-sales-sql";
import { cleanLegacyBackup } from "./clean-legacy-backup";
import { createCleaningContext } from "./cleaning/create-cleaning-context";
import type { DatabaseSeed } from "./models/database-seed";
import type { LegacyBackup } from "./models/legacy-backup";

/**
 * Convierte el respaldo anterior en un script SQL que se carga DESPUÉS de crear
 * la base con `esquema_alsa_medic.sql`. Limpia primero; todo va en una transacción.
 */
export function buildDatabaseSeed(original: LegacyBackup, generatedOn: string): DatabaseSeed {
	const cleaning = createCleaningContext();
	const backup = cleanLegacyBackup(original, cleaning.context);
	const statements = [
		...buildCatalogSql(backup),
		...buildSalesSql(backup),
		...buildPurchasesSql(backup),
		...buildCreditsSql(backup),
		...buildMovementsSql(backup, cleaning.context),
	];

	const header = [
		"-- ============================================================",
		"--  ALSA MEDIC - Datos migrados del sistema anterior",
		`--  Generado el ${generatedOn}`,
		"--  Cargar DESPUÉS de esquema_alsa_medic.sql (base alsa_medic_erp).",
		"--  Los datos ya pasaron por la limpieza (espacios, correos, RFC, largos,",
		"--  importes y referencias válidos). Todo corre en una sola transacción.",
		"--  Si algo falla, ejecuta ROLLBACK; antes de volver a intentarlo.",
		"--  Nota: el esquema no guarda capital ni interés de los pagos de crédito.",
		"-- ============================================================",
	].join("\n");

	return {
		sql: `${header}\n\nSTART TRANSACTION;\n\n${statements.join("\n\n")}\n\nCOMMIT;\n`,
		report: { cleanups: cleaning.cleanups(), warnings: cleaning.warnings() },
		backup,
	};
}
