import { describe, expect, it } from "vitest";
import { getNetMargin } from "./get-net-margin";

describe("margen neto", () => {
	it("calcula el margen con un decimal", () => {
		expect(getNetMargin(3000, 1072.5)).toBe(35.8);
	});

	it("devuelve cero cuando no hay ingresos", () => {
		expect(getNetMargin(0, -100)).toBe(0);
	});

	it("conserva el signo negativo", () => {
		expect(getNetMargin(1000, -250)).toBe(-25);
	});
});
