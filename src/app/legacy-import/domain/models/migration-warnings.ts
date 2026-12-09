/** Recoge avisos sin repetirlos. */
export interface MigrationWarnings {
	add(message: string): void;
}
