import { describe, expect, it } from "vitest";
import type { Transaction } from "./models/transaction";
import { sortTransactions } from "./sort-transactions";

const movement = (number: number, date: string): Transaction => ({
	id: `mov-${number}`,
	number,
	date,
	type: "Ingreso",
	amount: 1,
	category: "Anticipo",
	concept: "Anticipo",
	automatic: false,
});

describe("orden de movimientos", () => {
	it("va del más reciente al más antiguo y desempata por número", () => {
		const sorted = sortTransactions([
			movement(1, "2026-11-01"),
			movement(2, "2026-11-28"),
			movement(3, "2026-11-28"),
		]);

		expect(sorted.map((item) => item.number)).toEqual([3, 2, 1]);
	});
});
