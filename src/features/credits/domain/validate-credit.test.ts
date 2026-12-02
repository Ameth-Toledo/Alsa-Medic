import { describe, expect, it } from "vitest";
import type { CreditForm } from "./models/credit-form";
import { validateCredit } from "./validate-credit";

const form: CreditForm = {
	creditor: "Banco",
	calculationMethod: "rate",
	amount: "1000",
	annualRate: "0",
	fixedTotal: "",
	termMonths: "12",
	date: "2026-01-10",
	notes: "",
};

describe("validar crédito", () => {
	it("acepta un crédito válido por tasa", () => {
		expect(validateCredit(form)).toEqual({});
	});

	it("exige acreedor, monto, plazo y fecha", () => {
		const errors = validateCredit({
			...form,
			creditor: " ",
			amount: "0",
			termMonths: "0",
			date: "",
		});

		expect(errors).toMatchObject({
			creditor: expect.any(String),
			amount: expect.any(String),
			termMonths: expect.any(String),
			date: expect.any(String),
		});
	});

	it("valida el total fijo contra el monto recibido", () => {
		const errors = validateCredit({
			...form,
			calculationMethod: "fixed",
			fixedTotal: "900",
		});

		expect(errors.fixedTotal).toBe(
			"El total a devolver no puede ser menor al monto recibido.",
		);
	});
});
