export function normalizeText(value: string) {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.trim();
}

export function getInitials(name: string) {
	const words = name.split(/\s+/).filter((word) => word.length > 2);
	const initials = words
		.slice(0, 2)
		.map((word) => word[0])
		.join("");

	return (initials || name.slice(0, 2)).toUpperCase();
}

/** Convierte lo escrito en un campo numérico; vacío o inválido devuelve NaN. */
export function parseAmount(value: string) {
	const clean = value.replace(/[$,\s]/g, "");
	return clean === "" ? Number.NaN : Number(clean);
}
