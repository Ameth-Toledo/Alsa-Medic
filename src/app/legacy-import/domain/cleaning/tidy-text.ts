import type { CleaningContext } from "../models/cleaning-context";

interface TidyOptions {
	/** Largo máximo que acepta la base de datos. */
	max?: number;
	/** Conserva los saltos de línea (campos tipo TEXT). */
	multiline?: boolean;
}

/**
 * Limpia un texto: sin espacios de más ni barras invertidas (que MySQL y
 * PostgreSQL leen distinto), y lo recorta al largo de la base. Vacío → undefined.
 */
export function tidyText(
	value: string | undefined | null,
	context: CleaningContext,
	{ max, multiline = false }: TidyOptions = {},
): string | undefined {
	if (value === undefined || value === null) return undefined;
	const original = String(value);

	let text = original.replaceAll("\\", "/");
	text = multiline
		? text.split(/\r?\n/).map((line) => line.replace(/[ \t\u00a0]+/g, " ").trim()).join("\n").trim()
		: text.replace(/\s+/g, " ").trim();

	if (!text) {
		if (original !== "") context.fixed("Textos con solo espacios guardados como vacíos");
		else context.fixed("Textos vacíos ('') guardados como vacíos reales (NULL)");
		return undefined;
	}
	if (text !== original) context.fixed("Textos con espacios sobrantes o barras invertidas");
	if (max !== undefined && text.length > max) {
		context.fixed(`Textos recortados al largo que acepta la base (${max})`);
		context.warn(`Un texto se recortó a ${max} caracteres: «${text.slice(0, 40)}…»`);
		text = text.slice(0, max).trim();
	}
	return text;
}
