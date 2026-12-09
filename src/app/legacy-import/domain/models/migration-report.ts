import type { MigrationCount } from "./migration-count";

export interface MigrationReport {
	counts: MigrationCount[];
	/** Correcciones automáticas de la limpieza, con cuántas veces se aplicaron. */
	cleanups: MigrationCount[];
	/** Cosas que no se pudieron traducir tal cual; la persona debe revisarlas. */
	warnings: string[];
}
