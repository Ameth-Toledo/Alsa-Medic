import type { LegacyBackup } from "./models/legacy-backup";

const lists = [
	"projects",
	"clients",
	"suppliers",
	"products",
	"stockMoves",
	"sales",
	"txns",
	"supMoves",
	"quotes",
	"credits",
	"pos",
] as const;

/** Lee el texto del .json y completa las listas que falten. */
export function parseLegacyBackup(text: string): LegacyBackup {
	let parsed: unknown;
	try {
		parsed = JSON.parse(text);
	} catch {
		throw new Error("El archivo no es un JSON válido.");
	}

	if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
		throw new Error("El archivo no tiene el formato de un respaldo del sistema anterior.");
	}

	const source = parsed as Record<string, unknown>;
	if (!Array.isArray(source.sales) && !Array.isArray(source.clients)) {
		throw new Error("El archivo no parece un respaldo del sistema anterior (faltan clientes y ventas).");
	}

	const backup: Record<string, unknown> = {
		meta: typeof source.meta === "object" && source.meta !== null ? source.meta : {},
		seq: typeof source.seq === "object" && source.seq !== null ? source.seq : {},
	};
	lists.forEach((name) => {
		backup[name] = Array.isArray(source[name]) ? source[name] : [];
	});

	return backup as unknown as LegacyBackup;
}
