import { describe, expect, it } from "vitest";
import { formatAmount } from "./format-amount";

describe("formato de dinero", () => {
	it("usa miles y dos decimales", () => {
		expect(formatAmount(1843.25)).toBe("$1,843.25");
	});

	it("nunca muestra números negativos", () => {
		expect(formatAmount(-3250.5)).toBe("$0.00");
		expect(formatAmount(-0.001)).toBe("$0.00");
		expect(formatAmount(-0)).toBe("$0.00");
	});
});
