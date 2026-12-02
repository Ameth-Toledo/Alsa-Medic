import type { SparklineBar } from "./models/sparkline-bar";

/**
 * Barras de una gráfica mínima: la altura es proporcional al valor más grande
 * (en valor absoluto) y siempre queda una franja visible para los ceros.
 */
export function getSparklineBars(series: number[]): SparklineBar[] {
	const max = Math.max(0, ...series.map((value) => Math.abs(value)));

	return series.map((value) => ({
		height: max === 0 ? 0 : Math.max(6, Math.round((Math.abs(value) / max) * 100)),
		negative: value < 0,
	}));
}
