/** "martes, 1 de diciembre" (sin año, en hora local). */
export function formatLongDate(date: Date) {
	const text = new Intl.DateTimeFormat("es-MX", {
		weekday: "long",
		day: "numeric",
		month: "long",
	}).format(date);

	return text.charAt(0).toUpperCase() + text.slice(1);
}
