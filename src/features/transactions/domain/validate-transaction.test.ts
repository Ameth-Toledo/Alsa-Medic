import { describe, expect, it } from "vitest";
import type { TransactionForm } from "./models/transaction-form";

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
import { validateTransaction } from "./validate-transaction";

describe("validación de movimientos", () => {
	it("exige monto mayor a 0 y fecha", () => {
		const errors = validateTransaction({ ...form, amount: "0", date: "" });
		expect(Object.keys(errors)).toEqual(["amount", "date"]);
	});

	it("valida los datos del crédito solo cuando aplica", () => {
		const credit = { ...form, origin: "credit" as const, annualRate: "-1", termMonths: "1.5" };
		expect(Object.keys(validateTransaction(credit))).toEqual(["lender", "annualRate", "termMonths"]);
		expect(validateTransaction({ ...credit, type: "Egreso" })).toEqual({});
	});
});
