import { describe, expect, it } from "vitest";
import { getMonthlyCashFlow } from "./get-monthly-cash-flow";

const movement = (
	number: number,
	date: string,
	type: "Ingreso" | "Egreso",
	amount: number,
	category = "Otros",
) => ({ id: `mov-${number}`, number, date, type, amount, category, concept: category });

describe("flujo mensual", () => {
	it("entrega seis meses, incluidos los vacíos", () => {
		const flow = getMonthlyCashFlow(
			[movement(1, "2026-11-03", "Egreso", 100)],
			new Date(2026, 10, 28),
		);

		expect(flow.map((item) => item.key)).toEqual(["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"]);
		expect(flow.at(-1)).toEqual({ key: "2026-11", income: 0, expense: 100 });
	});

	it("cruza el cambio de año", () => {
		expect(getMonthlyCashFlow([], new Date(2027, 0, 5))[0]).toEqual({ key: "2026-08", income: 0, expense: 0 });
	});
});
