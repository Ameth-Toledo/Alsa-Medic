import { describe, expect, it } from "vitest";
import { getTotalPayable } from "./get-total-payable";

describe("total por pagar", () => {
	it("no descuenta los saldos a favor", () => {
		expect(getTotalPayable([8428, -500, 0])).toBe(8428);
	});
});
