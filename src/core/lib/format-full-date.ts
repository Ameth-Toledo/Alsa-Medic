/** "02 de diciembre de 2026", en hora local. */
export function formatFullDate(date: Date) {
	return new Intl.DateTimeFormat("es-MX", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	}).format(date);
}
