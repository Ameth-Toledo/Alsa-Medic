import { describe, expect, it } from "vitest";
import { GetLedgerTransactionsUseCase } from "./get-ledger-transactions";

describe("movimientos del libro", () => {
	it("ordena y liga el proyecto por nombre", () => {
		const base = {
			type: "Ingreso" as const,
			amount: 1,
			category: "Anticipo",
			concept: "",
			automatic: false,
		};
		const result = new GetLedgerTransactionsUseCase({
			getTransactions: () => [
				{ ...base, id: "a", number: 1, date: "2026-01-01" },
				{ ...base, id: "b", number: 2, date: "2026-02-01", projectName: "Casa Norte" },
			],
			saveTransaction: () => {},
			deleteTransaction: () => {},
		}).execute([{ id: "pro-1", name: "casa norte" }]);

		expect(result.map((item) => item.id)).toEqual(["b", "a"]);
		expect(result[0].projectId).toBe("pro-1");
	});
});
