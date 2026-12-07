import { describe, expect, it } from "vitest";
import type { Transaction } from "../models/transaction";
import type { TransactionForm } from "../models/transaction-form";
import { createFakeTransactionRepositories } from "./fake-transaction-repository";
import { SaveTransactionUseCase } from "./save-transaction";

const current: Transaction = {
	id: "mov-4",
	number: 4,
	date: "2026-11-01",
	type: "Ingreso",
	amount: 100,
	category: "Anticipo",
	concept: "Anticipo",
	automatic: false,
};

const form: TransactionForm = {
	type: "Ingreso",
	amount: "250.5",
	date: "2026-11-28",
	category: "Anticipo",
	projectId: "",
	concept: "  Anticipo corregido ",
	origin: "normal",
	lender: "Financiera Ejemplo",
	calculation: "Tasa de interés anual (%)",
	annualRate: "12.5",
	termMonths: "12",
};

describe("guardar movimientos manuales", () => {
	it("crea con los datos limpios y sin proyecto cuando no se eligió", async () => {
		const { repository, creditRepository, created, credits } = createFakeTransactionRepositories();

		await new SaveTransactionUseCase(repository, creditRepository).execute(form);

		expect(created).toEqual([
			{
				type: "Ingreso",
				amount: 250.5,
				date: "2026-11-28",
				category: "Anticipo",
				concept: "Anticipo corregido",
				projectId: undefined,
			},
		]);
		expect(credits).toHaveLength(0);
	});

	it("usa la categoría como concepto si no se escribió uno", async () => {
		const { repository, creditRepository, created } = createFakeTransactionRepositories();

		await new SaveTransactionUseCase(repository, creditRepository).execute({ ...form, concept: " ", projectId: "p1" });

		expect(created[0]).toMatchObject({ concept: "Anticipo", projectId: "p1" });
	});

	it("al editar actualiza por id, sin crear un crédito aunque el formulario diga crédito", async () => {
		const { repository, creditRepository, updated, created, credits } = createFakeTransactionRepositories();

		await new SaveTransactionUseCase(repository, creditRepository).execute({ ...form, origin: "credit" }, current);

		expect(updated).toHaveLength(1);
		expect(updated[0]).toMatchObject({ id: "mov-4", input: { amount: 250.5 } });
		expect(created).toHaveLength(0);
		expect(credits).toHaveLength(0);
	});

	it("rechaza movimientos automáticos sin llamar a la API", async () => {
		const { repository, creditRepository, updated } = createFakeTransactionRepositories();

		await expect(
			new SaveTransactionUseCase(repository, creditRepository).execute(form, { ...current, automatic: true }),
		).rejects.toThrow();
		expect(updated).toHaveLength(0);
	});
});

describe("ingreso por crédito", () => {
	it("da de alta el crédito y no crea un movimiento a mano: la API registra el ingreso", async () => {
		const { repository, creditRepository, created, credits } = createFakeTransactionRepositories();

		await new SaveTransactionUseCase(repository, creditRepository).execute({ ...form, origin: "credit", lender: " Financiera Ejemplo " });

		expect(credits).toEqual([
			{ lender: "Financiera Ejemplo", amount: 250.5, date: "2026-11-28", annualRate: 12.5, termMonths: 12 },
		]);
		expect(created).toHaveLength(0);
	});
});
