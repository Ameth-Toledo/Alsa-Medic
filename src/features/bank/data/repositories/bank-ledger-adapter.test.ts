import { describe, expect, it } from "vitest";
import { BankLedgerAdapter } from "./bank-ledger-adapter";

describe("adaptador del libro para Bancos", () => {
	it("entrega solo los campos que Bancos conoce", () => {
		const stored = {
			id: "mov-1",
			number: 1,
			date: "2026-11-28",
			type: "Ingreso" as const,
			amount: 5,
			category: "Anticipo",
			concept: "Anticipo",
			automatic: false,
		};

		const [movement] = new BankLedgerAdapter({ execute: () => [stored] }).getMovements();

		expect(movement).toMatchObject({ id: "mov-1", amount: 5 });
		expect(movement).not.toHaveProperty("automatic");
	});
});
