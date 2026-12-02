import { describe, expect, it } from "vitest";
import { formatLongDate } from "./format-long-date";

describe("fecha larga", () => {
	it("pone día de la semana, día y mes con la inicial en mayúscula", () => {
		expect(formatLongDate(new Date(2026, 11, 1))).toBe("Martes, 1 de diciembre");
	});
});
