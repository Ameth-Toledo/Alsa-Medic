const formatter = new Intl.NumberFormat("es-MX", {
	maximumFractionDigits: 2,
});

export function formatRate(value: number) {
	return `${formatter.format(value)}%`;
}
