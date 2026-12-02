const months = [
	"Ene",
	"Feb",
	"Mar",
	"Abr",
	"May",
	"Jun",
	"Jul",
	"Ago",
	"Sep",
	"Oct",
	"Nov",
	"Dic",
];

/** "2026-06" → "Jun" */
export function getMonthLabel(key: string) {
	return months[Number(key.slice(5, 7)) - 1] ?? key;
}

/** Cinco marcas "redondas" que cubren el valor máximo. */
export function getAxisTicks(maxValue: number) {
	const rough = Math.max(maxValue, 4000) / 4;
	const power = 10 ** Math.floor(Math.log10(rough));
	const step = [1, 2, 2.5, 5, 10]
		.map((factor) => factor * power)
		.find((candidate) => candidate >= rough) as number;

	return [0, 1, 2, 3, 4].map((index) => index * step);
}

export function formatThousandsTick(value: number) {
	if (value === 0) return "$0";
	return `$${(value / 1000).toLocaleString("es-MX", { maximumFractionDigits: 1 })}k`;
}
