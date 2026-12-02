import { describe, expect, it } from "vitest";
import { getSparklineBars } from "./sparkline-bars";

describe("barras de la tendencia", () => {
	it("escala al valor más grande y marca los negativos", () => {
		expect(getSparklineBars([50, -100, 0.5])).toEqual([
			{ height: 50, negative: false },
			{ height: 100, negative: true },
			{ height: 6, negative: false },
		]);
	});

	it("sin movimiento no dibuja barras", () => {
		expect(getSparklineBars([0, 0])).toEqual([
			{ height: 0, negative: false },
			{ height: 0, negative: false },
		]);
		expect(getSparklineBars([])).toEqual([]);
	});
});
