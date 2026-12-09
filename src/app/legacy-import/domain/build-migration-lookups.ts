import type { LegacyBackup } from "./models/legacy-backup";
import type { MigrationLookups } from "./models/migration-lookups";

export function buildMigrationLookups(backup: LegacyBackup): MigrationLookups {
	return {
		clientNameById: new Map(backup.clients.map((client) => [client.id, client.name.trim()])),
		projectNameById: new Map(backup.projects.map((project) => [project.id, project.name.trim()])),
		saleFolioById: new Map(backup.sales.map((sale) => [sale.id, sale.folio])),
	};
}
