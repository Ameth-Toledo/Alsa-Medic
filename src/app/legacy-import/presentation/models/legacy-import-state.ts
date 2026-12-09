import type { MigrationPlan } from "../../domain/models/migration-plan";

/** Etapa del asistente de importación. */
export type LegacyImportState =
	| { step: "idle" }
	| { step: "loading"; fileName: string }
	| { step: "ready"; fileName: string; source: string; plan: MigrationPlan }
	| { step: "confirm"; fileName: string; source: string; plan: MigrationPlan }
	| { step: "done"; plan: MigrationPlan; backupName: string };
