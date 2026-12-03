import { describe, expect, it } from "vitest";
import { normalizeEmail } from "./normalize-email";

describe("normalizeEmail", () => {
	it("quita espacios y pasa a minúsculas", () => {
		expect(normalizeEmail("  Admin1@AlsaMedic.com ")).toBe("admin1@alsamedic.com");
	});
});
