import { describe, expect, it } from "vitest";
import { emptyTransactionFilters } from "./empty-transaction-filters";
import { filterTransactions } from "./filter-transactions";
import type { Transaction } from "./models/transaction";

const movement = (patch: Partial<Transaction>): Transaction => ({
	id: "mov",
	number: 1,
	date: "2026-11-10",
	type: "Ingreso",
	amount: 100,
	category: "Anticipo",
	concept: "",
	automatic: false,
	...patch,
});

const transactions = [
	movement({ id: "a" }),
	movement({ id: "b", type: "Egreso", projectId: "pro-2" }),
	movement({ id: "c", type: "Egreso", projectId: "pro-2", date: "2026-02-01" }),
	movement({ id: "d", date: "2025-11-10", category: "Pago" }),
];

describe("filtrar movimientos", () => {
	it("combina tipo, periodo y proyecto", () => {
		const result = filterTransactions(
			transactions,
			{ type: "Egreso", period: "month", category: "", projectId: "pro-2" },
			"2026-11-28",
		);
		expect(result.map((item) => item.id)).toEqual(["b"]);
	});

	it("sin filtros devuelve todo y por año recorta", () => {
		expect(filterTransactions(transactions, emptyTransactionFilters, "2026-11-28")).toHaveLength(4);
		expect(
			filterTransactions(transactions, { ...emptyTransactionFilters, period: "year" }, "2026-11-28"),
		).toHaveLength(3);
	});

	it("filtra por categoría", () => {
		expect(
			filterTransactions(transactions, { ...emptyTransactionFilters, category: "Pago" }, "2026-11-28").map((item) => item.id),
		).toEqual(["d"]);
	});
});
