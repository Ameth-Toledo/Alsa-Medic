const shortMonths = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const longMonths = [
	"enero", "febrero", "marzo", "abril", "mayo", "junio",
	"julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function parts(value: string) {
	const [year, month, day] = value.split("-").map(Number);
	return year && month && day ? { year, month, day } : null;
}

/** "9 oct 2026". */
export function formatQuotationDate(value: string) {
	const date = parts(value);
	return date ? `${date.day} ${shortMonths[date.month - 1]} ${date.year}` : value;
}

/** "9 de octubre de 2026". */
export function formatQuotationLongDate(value: string) {
	const date = parts(value);
	return date ? `${date.day} de ${longMonths[date.month - 1]} de ${date.year}` : value;
}
