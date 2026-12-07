import { describe, expect, it } from "vitest";
import type { Transaction } from "../models/transaction";
import { DeleteTransactionUseCase } from "./delete-transaction";
import { createFakeTransactionRepositories } from "./fake-transaction-repository";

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
	it("elimina los manuales", async () => {
		const { repository, deleted } = createFakeTransactionRepositories();

		await new DeleteTransactionUseCase(repository).execute(manual);

		expect(deleted).toEqual(["mov-1"]);
	});

	it("no elimina movimientos automáticos ni llama a la API", async () => {
		const { repository, deleted } = createFakeTransactionRepositories();

		await expect(new DeleteTransactionUseCase(repository).execute({ ...manual, automatic: true })).rejects.toThrow();
		expect(deleted).toHaveLength(0);
	});
});
