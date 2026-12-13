import { describe, expect, it } from "vitest";
import { formatResult } from "./format-result";

describe("formatResult", () => {
	it("a favor se ve como un monto normal", () => {
		expect(formatResult(1200, "de pérdida")).toBe("$1,200.00");
		expect(formatResult(0, "de pérdida")).toBe("$0.00");
	});

	it("en contra muestra el monto en positivo y la palabra, sin signo menos", () => {
		expect(formatResult(-1200.5, "de pérdida")).toBe("$1,200.50 de pérdida");
		expect(formatResult(-0.001, "de pérdida")).toBe("$0.00");
	});
});
