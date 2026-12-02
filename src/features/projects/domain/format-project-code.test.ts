import { describe, expect, it } from "vitest";
import { formatProjectCode } from "./format-project-code";

describe("folio de proyecto", () => {
	it("usa tres dígitos", () => {
		expect(formatProjectCode(7)).toBe("PRY-007");
	});
});
