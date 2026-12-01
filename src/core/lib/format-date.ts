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

export function formatDate(value: string) {
	const [year, month, day] = value.split("-").map(Number);
	if (!year || !month || !day) return "—";
	return `${day} ${months[month - 1]} ${year}`;
}

/** Fecha local en formato AAAA-MM-DD (toISOString usaría UTC). */
export function toIsoDate(date: Date) {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}
