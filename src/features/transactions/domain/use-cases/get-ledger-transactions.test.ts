import { describe, expect, it } from "vitest";
import { createFakeTransactionRepositories } from "./fake-transaction-repository";
import { GetLedgerTransactionsUseCase } from "./get-ledger-transactions";

describe("movimientos del libro", () => {
	it("ordena los movimientos y entrega las categorías", async () => {
		const base = { type: "Ingreso" as const, amount: 1, category: "Anticipo", concept: "", automatic: false };
		const categories = [{ type: "Ingreso" as const, name: "Anticipo", system: false }];
		const { repository } = createFakeTransactionRepositories(
			[
				{ ...base, id: "a", number: 1, date: "2026-01-01" },
				{ ...base, id: "b", number: 2, date: "2026-02-01" },
			],
			categories,
		);

		const ledger = await new GetLedgerTransactionsUseCase(repository).execute();

		expect(ledger.transactions.map((item) => item.id)).toEqual(["b", "a"]);
		expect(ledger.categories).toEqual(categories);
	});
});
