import { describe, expect, it } from "vitest";
import { getTransactionCode } from "./get-transaction-code";

describe("folio del movimiento", () => {
	it("completa el consecutivo y respeta el folio externo", () => {
		expect(getTransactionCode({ number: 7 })).toBe("MOV-0007");
		expect(getTransactionCode({ number: 7, code: "ABO-0003" })).toBe("ABO-0003");
	});
});
