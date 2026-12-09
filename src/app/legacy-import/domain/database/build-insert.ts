import type { SqlValue } from "./sql-value";

/** Un INSERT con todas las filas; sin filas no genera nada. */
export function buildInsert(table: string, columns: string[], rows: SqlValue[][]): string[] {
	if (rows.length === 0) return [];
	const values = rows.map((row) => `  (${row.join(", ")})`).join(",\n");
	return [`INSERT INTO ${table} (${columns.join(", ")}) VALUES\n${values};`];
}
