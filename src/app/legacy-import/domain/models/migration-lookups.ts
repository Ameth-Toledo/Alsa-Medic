/** Búsquedas del respaldo anterior: los registros se enlazaban por id. */
export interface MigrationLookups {
	clientNameById: Map<string, string>;
	projectNameById: Map<string, string>;
	saleFolioById: Map<string, string>;
}
