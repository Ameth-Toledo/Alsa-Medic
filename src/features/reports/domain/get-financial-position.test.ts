import { describe, expect, it } from "vitest";
import { getFinancialPosition } from "./get-financial-position";

describe("posición financiera", () => {
	it("calcula la posición neta como cuentas por cobrar menos por pagar", () => {
		expect(getFinancialPosition(2400, 7880, 6500)).toEqual({
			receivables: 2400,
			payables: 7880,
			inventory: 6500,
			net: -5480,
		});
	});
});
