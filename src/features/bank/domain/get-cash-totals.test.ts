import { describe, expect, it } from "vitest";
import { getCashTotals } from "./get-cash-totals";

const movement = (
	number: number,
	date: string,
	type: "Ingreso" | "Egreso",
	amount: number,
	category = "Otros",
) => ({ id: `mov-${number}`, number, date, type, amount, category, concept: category });

describe("totales de efectivo", () => {
	it("resta egresos a ingresos sin errores de redondeo", () => {
		expect(
			getCashTotals([
				movement(1, "2026-11-01", "Ingreso", 0.1),
				movement(2, "2026-11-01", "Ingreso", 0.2),
				movement(3, "2026-11-01", "Egreso", 0.3),
			]),
		).toEqual({ income: 0.3, expense: 0.3, balance: 0 });
	});
});
