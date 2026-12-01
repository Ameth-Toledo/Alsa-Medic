import { describe, expect, it } from "vitest";
import type { CreditRequest } from "../models/credit-request";
import type { Transaction } from "../models/transaction";
import type { TransactionForm } from "../models/transaction-form";

const form: TransactionForm = {
	type: "Ingreso",
	amount: "100",
	date: "2026-11-28",
	category: "Anticipo",
	projectId: "",
	concept: "",
	origin: "normal",
	lender: "",
	calculation: "Tasa de interés anual (%)",
	annualRate: "0",
	termMonths: "12",
};
import { SaveTransactionUseCase } from "./save-transaction";

describe("guardar movimientos", () => {
	it("crea el pasivo junto con el ingreso por crédito", () => {
		const saved: Transaction[] = [];
		const credits: CreditRequest[] = [];
		new SaveTransactionUseCase(
			{ getTransactions: () => saved, saveTransaction: (item) => saved.push(item) },
			{ saveCreditRequest: (item) => credits.push(item) },
		).execute({ ...form, origin: "credit", lender: "Financiera Ejemplo" });

		expect(saved[0]).toMatchObject({ category: "Crédito recibido", automatic: true });
		expect(credits[0]).toMatchObject({ amount: 100, termMonths: 12, transactionId: saved[0].id });
	});
});
