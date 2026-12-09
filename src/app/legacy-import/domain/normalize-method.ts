import { normalizeText } from "../../../core/lib/text";
import type { MigrationWarnings } from "./models/migration-warnings";

/**
 * Busca el método de pago entre los que acepta el sistema nuevo (sin distinguir
 * acentos ni mayúsculas). Si no existe usa `fallback` y lo avisa una vez.
 */
export function normalizeMethod<T extends string>(
	raw: string | undefined,
	options: readonly T[],
	fallback: T,
	warnings: MigrationWarnings,
	context: string,
): T {
	const found = options.find((option) => normalizeText(option) === normalizeText(raw ?? ""));
	if (found) return found;

	warnings.add(
		raw?.trim()
			? `${context}: el método "${raw}" no existe en el sistema nuevo, se usó ${fallback}.`
			: `${context}: el sistema anterior no guardó el método de pago, se usó ${fallback}.`,
	);
	return fallback;
}
