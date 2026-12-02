export function formatMargin(value: number) {
	const normalized = value === 0 ? 0 : value;

	return `${normalized.toFixed(1)}%`;
}
