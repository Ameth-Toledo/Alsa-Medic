import { describe, expect, it } from "vitest";
import { GetBankOverviewUseCase } from "./get-bank-overview";

const movement = (
	number: number,
	date: string,
	type: "Ingreso" | "Egreso",
	amount: number,
	category = "Otros",
) => ({ id: `mov-${number}`, number, date, type, amount, category, concept: category });

describe("resumen de Bancos", () => {
	it("separa créditos y entrega los diez más recientes", () => {
		const movements = [
			movement(1, "2026-11-01", "Ingreso", 500, "Crédito recibido"),
			movement(2, "2026-11-02", "Egreso", 100, "Pago de crédito"),
			...Array.from({ length: 10 }, (_, index) =>
				movement(index + 3, "2026-11-10", "Ingreso", 1),
			),
		];
		const overview = new GetBankOverviewUseCase({ getMovements: () => movements }).execute(
			new Date(2026, 10, 28),
		);

		expect(overview).toMatchObject({ creditIncome: 500, creditPayments: 100 });
		expect(overview.totals.balance).toBe(410);
		expect(overview.trend).toMatchObject({ income: 510, expense: 100, net: 410, netChange: 410 });
		expect(overview.recent.map((item) => item.number)).toEqual([12, 11, 10, 9, 8, 7, 6, 5, 4, 3]);
	});
});
