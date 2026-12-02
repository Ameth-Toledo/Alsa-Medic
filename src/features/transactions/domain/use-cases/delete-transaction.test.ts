import { describe, expect, it } from "vitest";
import type { Transaction } from "../models/transaction";
import { DeleteTransactionUseCase } from "./delete-transaction";

const manual: Transaction = {
	id: "mov-1",
	number: 1,
	date: "2026-11-01",
	type: "Egreso",
	amount: 10,
	category: "Otros",
	concept: "",
	automatic: false,
};

describe("eliminar movimientos", () => {
	it("elimina los manuales", () => {
		const deleted: string[] = [];
		new DeleteTransactionUseCase({
			getTransactions: () => [],
			saveTransaction: () => {},
			deleteTransaction: (id) => deleted.push(id),
		}).execute(manual);
		expect(deleted).toEqual(["mov-1"]);
	});

	it("no elimina movimientos automáticos", () => {
		const useCase = new DeleteTransactionUseCase({
			getTransactions: () => [],
			saveTransaction: () => {},
			deleteTransaction: () => {},
		});
		expect(() => useCase.execute({ ...manual, automatic: true })).toThrow();
	});
});
