import { describe, expect, it } from "vitest";
import type { CreditRequest } from "../models/credit-request";
import type { Transaction } from "../models/transaction";
import type { TransactionForm } from "../models/transaction-form";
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
	amount: "250",
	date: "2026-11-28",
	category: "Anticipo",
	projectId: "",
	concept: "Anticipo corregido",
	origin: "credit",
	lender: "Financiera Ejemplo",
	calculation: "Tasa de interés anual (%)",
	annualRate: "0",
	termMonths: "12",
};

function setup() {
	const saved: Transaction[] = [];
	const credits: CreditRequest[] = [];
	const useCase = new SaveTransactionUseCase(
		{
			getTransactions: () => [current],
			saveTransaction: (item) => saved.push(item),
			deleteTransaction: () => {},
		},
		{ saveCreditRequest: (item) => credits.push(item) },
	);

	return { useCase, saved, credits };
}

describe("editar movimientos", () => {
	it("conserva id y número y no crea un crédito", () => {
		const { useCase, saved, credits } = setup();

		useCase.execute(form, current);

		expect(saved[0]).toMatchObject({ id: "mov-4", number: 4, amount: 250, automatic: false });
		expect(credits).toHaveLength(0);
	});

	it("rechaza movimientos automáticos", () => {
		const { useCase, saved } = setup();

		expect(() => useCase.execute(form, { ...current, automatic: true })).toThrow();
		expect(saved).toHaveLength(0);
	});
});

describe("guardar movimientos", () => {
	it("crea el pasivo junto con el ingreso por crédito", () => {
		const saved: Transaction[] = [];
		const credits: CreditRequest[] = [];
		new SaveTransactionUseCase(
			{
				getTransactions: () => saved,
				saveTransaction: (item) => saved.push(item),
				deleteTransaction: () => {},
			},
			{ saveCreditRequest: (item) => credits.push(item) },
		).execute({ ...form, origin: "credit", lender: "Financiera Ejemplo" });

		expect(saved[0]).toMatchObject({ category: "Crédito recibido", automatic: true });
		expect(credits[0]).toMatchObject({ amount: 250, termMonths: 12, transactionId: saved[0].id });
	});
});
