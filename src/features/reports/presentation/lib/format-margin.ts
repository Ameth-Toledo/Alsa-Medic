/** Porcentaje con un decimal; una pérdida se escribe con palabras, sin signo menos. */
export function formatMargin(value: number) {
	const normalized = value === 0 ? 0 : value;

	return normalized < 0 ? `${Math.abs(normalized).toFixed(1)}% de pérdida` : `${normalized.toFixed(1)}%`;
}
