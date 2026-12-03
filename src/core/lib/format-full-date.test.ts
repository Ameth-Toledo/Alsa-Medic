import { describe, expect, it } from "vitest";
import { formatFullDate } from "./format-full-date";

describe("fecha completa", () => {
	it("escribe día, mes y año", () => {
		expect(formatFullDate(new Date(2026, 11, 2))).toBe("02 de diciembre de 2026");
	});
});
