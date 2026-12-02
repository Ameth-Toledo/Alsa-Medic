import { describe, expect, it } from "vitest";
import { calculateCredit } from "./calculate-credit";

describe("calcular crédito", () => {
	it("calcula la cuota con tasa anual", () => {
		const result = calculateCredit(1000, "rate", 12, 0, 12);

		expect(result.installment).toBe(88.85);
		expect(result.totalToPay).toBe(1066.19);
		expect(result.totalInterest).toBe(66.19);
	});

	it("calcula la cuota con importe fijo", () => {
		const result = calculateCredit(1000, "fixed", 0, 1200, 12);

		expect(result).toEqual({
			installment: 100,
			totalToPay: 1200,
			totalInterest: 200,
		});
	});

	it("no cobra intereses cuando la tasa es 0", () => {
		const result = calculateCredit(1200, "rate", 0, 0, 12);

		expect(result.installment).toBe(100);
		expect(result.totalToPay).toBe(1200);
		expect(result.totalInterest).toBe(0);
	});
});
