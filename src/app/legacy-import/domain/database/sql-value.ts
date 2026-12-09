/** Un valor ya escrito como SQL (comillas, NULL, números). */
export type SqlValue = string;

export const sqlNull: SqlValue = "NULL";
export const sqlDefault: SqlValue = "DEFAULT";

export function sqlText(value: string | undefined | null): SqlValue {
	if (value === undefined || value === null) return sqlNull;
	// MySQL lee \' como comilla escapada, así que la barra se duplica; el NUL no tiene lugar en un texto.
	const safe = value.replaceAll("\0", "").replaceAll("\\", "\\\\").replaceAll("'", "''");
	return `'${safe}'`;
}

/** Decimal con la escala de su columna (cantidades 2, importes 4). */
export function sqlDecimal(value: number | undefined | null, scale: number): SqlValue {
	return value === undefined || value === null || !Number.isFinite(value) ? sqlNull : value.toFixed(scale);
}

export function sqlInteger(value: number | undefined | null): SqlValue {
	return value === undefined || value === null || !Number.isFinite(value) ? sqlNull : String(Math.trunc(value));
}

export function sqlBoolean(value: boolean): SqlValue {
	return value ? "TRUE" : "FALSE";
}

/** AAAA-MM-DD → 'AAAA-MM-DD'. */
export function sqlDate(value: string | undefined | null): SqlValue {
	return sqlText(value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined);
}

/** ISO en UTC → 'AAAA-MM-DD HH:MM:SS.mmm'; sin fecha válida usa el valor por defecto de la tabla. */
export function sqlTimestamp(value: string | undefined | null): SqlValue {
	const date = value ? new Date(value) : undefined;
	if (!date || Number.isNaN(date.getTime())) return sqlDefault;
	return `'${date.toISOString().replace("T", " ").replace("Z", "")}'`;
}
