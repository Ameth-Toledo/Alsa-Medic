import { describe, expect, it } from "vitest";
import { formatThousandsTick, getAxisTicks, getMonthLabel } from "./chart-axis";

describe("ejes de gráfica", () => {
	it("ajusta el eje al máximo en miles", () => {
		expect(getAxisTicks(50000).map(formatThousandsTick)).toEqual(["$0", "$20k", "$40k", "$60k", "$80k"]);
		expect(getAxisTicks(0)[4]).toBe(4000);
	});

	it("nombra el mes", () => {
		expect(getMonthLabel("2026-06")).toBe("Jun");
	});
});
