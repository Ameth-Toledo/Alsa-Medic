import { describe, expect, it } from "vitest";
import { getMonthlyTrend } from "./get-monthly-trend";

describe("tendencia mensual", () => {
	it("toma el último mes como actual y compara con el anterior", () => {
		const trend = getMonthlyTrend([
			{ key: "2026-09", income: 100, expense: 40 },
			{ key: "2026-10", income: 200, expense: 150 },
			{ key: "2026-11", income: 500, expense: 120.5 },
		]);

		expect(trend).toEqual({
			income: 500,
			expense: 120.5,
			net: 379.5,
			netChange: 329.5,
			series: [60, 50, 379.5],
		});
	});

	it("sin meses devuelve ceros y sin comparación", () => {
		expect(getMonthlyTrend([])).toEqual({
			income: 0,
			expense: 0,
			net: 0,
			netChange: null,
			series: [],
		});
	});
});
