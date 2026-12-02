import { describe, expect, it } from "vitest";
import { formatSupplierCode } from "./format-supplier-code";

describe("código de proveedor", () => {
	it("rellena a tres dígitos", () => {
		expect(formatSupplierCode(7)).toBe("PRV-007");
		expect(formatSupplierCode(1234)).toBe("PRV-1234");
	});
});
