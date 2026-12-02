import { describe, expect, it } from "vitest";
import { getNextTransactionNumber } from "./get-next-transaction-number";
import type { Transaction } from "./models/transaction";

const movement = (number: number, code?: string): Transaction => ({
	id: `mov-${number}`,
	number,
	code,
	date: "2026-11-01",
	type: "Ingreso",
	amount: 1,
	category: "Anticipo",
	concept: "",
	automatic: false,
});

describe("siguiente folio MOV", () => {
	it("ignora los folios externos y empieza en 1", () => {
		expect(getNextTransactionNumber([])).toBe(1);
		expect(getNextTransactionNumber([movement(3), movement(9, "ABO-0009")])).toBe(4);
	});
});
