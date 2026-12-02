import { describe, expect, it } from "vitest";
import { getFlowAxisTicks } from "./get-flow-axis-ticks";

describe("ticks del flujo mensual", () => {
	it("redondea el tope hacia arriba a miles", () => {
		expect(getFlowAxisTicks(20000)).toEqual([0, 10000, 20000]);
	});

	it("incluye un punto medio cuando el tope lo permite", () => {
		expect(getFlowAxisTicks(2400)).toEqual([0, 2000, 3000]);
	});

	it("evita ticks duplicados con montos pequeños o vacíos", () => {
		expect(getFlowAxisTicks(0)).toEqual([0, 1000]);
		expect(getFlowAxisTicks(800)).toEqual([0, 1000]);
	});
});
