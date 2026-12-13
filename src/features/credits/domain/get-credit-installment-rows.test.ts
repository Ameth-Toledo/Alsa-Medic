import { describe, expect, it } from "vitest";
import { getCreditInstallmentRows } from "./get-credit-installment-rows";
import type { Credit } from "./models/credit";

const credit: Credit = {
	id: "c1",
	number: 4,
	folio: "CRED-004",
	creditor: "Banco",
	calculationMethod: "rate",
	amount: 300,
	annualRate: 12,
	termMonths: 3,
	installment: 110,
	totalToPay: 330,
	totalInterest: 30,
	date: "2026-10-01",
	schedule: [
		{ number: 1, dueDate: "2026-11-01", amount: 110, principal: 100, interest: 10, balance: 200 },
		{ number: 2, dueDate: "2026-12-01", amount: 110, principal: 100, interest: 10, balance: 100 },
		{ number: 3, dueDate: "2027-01-01", amount: 110, principal: 100, interest: 10, balance: 0 },
	],
	payments: [],
};

const paying = (principal: number): Credit => ({
	...credit,
	payments: [{ id: "p1", date: "2026-11-01", amount: principal, principal, interest: 0, method: "Transferencia" }],
});

describe("estado de cada cuota del crédito", () => {
	it("sin pagos, las cuotas con fecha pasada están vencidas y las demás pendientes", () => {
		expect(getCreditInstallmentRows(credit, "2026-12-10").map((row) => row.state)).toEqual([
			"Vencida",
			"Vencida",
			"Pendiente",
		]);
	});

	it("el capital abonado marca como pagadas las primeras cuotas", () => {
		expect(getCreditInstallmentRows(paying(100), "2026-12-10").map((row) => row.state)).toEqual([
			"Pagada",
			"Vencida",
			"Pendiente",
		]);
	});

	it("un abono parcial no marca la cuota como pagada", () => {
		expect(getCreditInstallmentRows(paying(99.99), "2026-10-15")[0].state).toBe("Pendiente");
	});

	it("liquidado: todas pagadas", () => {
		expect(getCreditInstallmentRows(paying(300), "2027-02-01").every((row) => row.state === "Pagada")).toBe(true);
	});

	it("liquidado con un centavo de diferencia en el cronograma: todas pagadas", () => {
		const drifting: Credit = {
			...credit,
			schedule: credit.schedule.map((row, index) => (index === 2 ? { ...row, principal: 100.01 } : row)),
			payments: [{ id: "p1", date: "2026-11-01", amount: 300, principal: 300, interest: 0, method: "Transferencia" }],
		};

		expect(getCreditInstallmentRows(drifting, "2027-02-01").map((row) => row.state)).toEqual(["Pagada", "Pagada", "Pagada"]);
	});

	it("conserva los importes de la tabla", () => {
		expect(getCreditInstallmentRows(credit, "2026-10-01")[1]).toMatchObject({ number: 2, interest: 10, principal: 100, balance: 100 });
	});
});
