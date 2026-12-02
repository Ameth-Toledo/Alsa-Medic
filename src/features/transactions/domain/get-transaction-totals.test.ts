import { describe, expect, it } from "vitest";
import { getTransactionTotals } from "./get-transaction-totals";
import type { Transaction } from "./models/transaction";

const movement = (id: string, type: Transaction["type"], amount: number): Transaction => ({
	id,
	number: 1,
	date: "2026-11-01",
	type,
	amount,
	category: "Anticipo",
	concept: "",
	automatic: false,
});

describe("totales de movimientos", () => {
	it("separa ingresos y egresos y redondea el balance", () => {
		expect(
			getTransactionTotals([
				movement("a", "Ingreso", 100.1),
				movement("b", "Ingreso", 0.2),
				movement("c", "Egreso", 50),
			]),
		).toEqual({ income: 100.3, expense: 50, balance: 50.3 });
		expect(getTransactionTotals([])).toEqual({ income: 0, expense: 0, balance: 0 });
	});
});
