import { describe, expect, it } from "vitest";
import { formatThousandsTick, getAxisTicks } from "../../bank/presentation/chart-axis";
import { seedTransactions } from "../data/constants/seed-transactions";
import type { CreditRequest } from "./models/credit-request";
import type { Transaction } from "./models/transaction";
import type { TransactionForm } from "./models/transaction-form";
import {
	getMonthlyCashFlow,
	getTotals,
	validateTransaction,
} from "./transaction-rules";
import { SaveTransactionUseCase } from "./use-cases/save-transaction";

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

describe("reglas de movimientos", () => {
	it("exige monto mayor a 0 y fecha", () => {
		const errors = validateTransaction({ ...form, amount: "0", date: "" });
		expect(Object.keys(errors)).toEqual(["amount", "date"]);
	});

	it("valida los datos del crédito solo cuando aplica", () => {
		const credit = { ...form, origin: "credit" as const, annualRate: "-1", termMonths: "1.5" };
		expect(Object.keys(validateTransaction(credit))).toEqual(["lender", "annualRate", "termMonths"]);
		expect(validateTransaction({ ...credit, type: "Egreso" })).toEqual({});
	});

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
		expect(credits[0]).toMatchObject({ amount: 100, termMonths: 12, transactionId: saved[0].id });
	});

	it("calcula totales y seis meses de flujo incluyendo vacíos", () => {
		const { income, expense, balance } = getTotals(seedTransactions);
		expect(balance).toBe(Math.round((income - expense) * 100) / 100);
		const flow = getMonthlyCashFlow(seedTransactions, new Date(2026, 10, 28));
		expect(flow.map((item) => item.key)).toEqual(["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"]);
		expect(getMonthlyCashFlow([], new Date(2027, 0, 5))[0]).toEqual({ key: "2026-08", income: 0, expense: 0 });
	});

	it("ajusta el eje al máximo en miles", () => {
		expect(getAxisTicks(50000).map(formatThousandsTick)).toEqual(["$0", "$20k", "$40k", "$60k", "$80k"]);
		expect(getAxisTicks(0)[4]).toBe(4000);
	});
});
