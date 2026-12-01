const months = [
	"ene",
	"feb",
	"mar",
	"abr",
	"may",
	"jun",
	"jul",
	"ago",
	"sep",
	"oct",
	"nov",
	"dic",
];

const shortMonths = [
	"ene",
	"feb",
	"mar",
	"abr",
	"may",
	"jun",
	"jul",
	"ago",
	"sep",
	"oct",
	"nov",
	"dic",
];

const longMonths = [
	"enero",
	"febrero",
	"marzo",
	"abril",
	"mayo",
	"junio",
	"julio",
	"agosto",
	"septiembre",
	"octubre",
	"noviembre",
	"diciembre",
];

export function formatSaleDate(value: string) {
	const [year, month, day] = value.split("-").map(Number);
	if (!year || !month || !day) return value;
	return `${day} ${months[month - 1]} ${year}`;
}

export function formatSaleShortDate(value: string) {
	const [year, month, day] = value.split("-").map(Number);
	if (!year || !month || !day) return value;
	return `${day} ${shortMonths[month - 1]} ${year}`;
}

export function formatSaleLongDate(value: string) {
	const [year, month, day] = value.split("-").map(Number);
	if (!year || !month || !day) return value;
	return `${day} de ${longMonths[month - 1]} de ${year}`;
}
