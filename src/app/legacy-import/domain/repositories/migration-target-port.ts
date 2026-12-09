import type { MigrationData } from "../models/migration-data";

/** Dónde se guarda lo migrado; el dominio no sabe si es localStorage o una API. */
export interface MigrationTargetPort {
	/** Copia de lo que hay ahora, en texto JSON, para poder volver atrás. */
	readCurrentBackup(): string;
	/** Reemplaza los datos actuales; si algo falla no deja nada a medias. */
	apply(data: MigrationData): void;
}
