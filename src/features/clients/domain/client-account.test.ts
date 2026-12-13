import { describe, expect, it } from "vitest";
import { buildClientStatement } from "./build-client-statement";
import { getClientAccountFigures } from "./get-client-account-figures";
import { getPendingSales } from "./get-pending-sales";
import type { ClientAccountSale } from "./models/client-account-sale";

const older: ClientAccountSale = {
	folio: "VTA-0001",
	date: "2026-10-01",
	total: 1000,
	paid: 600,
	credited: 100,
	balance: 300,
	payments: [
		{ id: "a1", date: "2026-10-05", amount: 400, method: "Efectivo" },
		{ id: "a2", date: "2026-10-20", amount: 200, method: "Transferencia", reference: "R-9" },
	],
	creditNotes: [{ id: "n1", date: "2026-10-10", amount: 100, reason: "Descuento" }],
};
const newer: ClientAccountSale = {
	folio: "VTA-0002",
	date: "2026-10-20",
	total: 500,
	paid: 0,
	credited: 0,
	balance: 500,
	payments: [],
	creditNotes: [],
};
const paid: ClientAccountSale = { ...newer, folio: "VTA-0003", date: "2026-09-01", total: 80, paid: 80, balance: 0 };

describe("estado de cuenta del cliente", () => {
	it("ordena por fecha, pone el cargo antes que el abono del mismo día y corre el saldo", () => {
		const statement = buildClientStatement([newer, older]);

		expect(statement.map((entry) => [entry.date, entry.kind, entry.reference, entry.charge, entry.payment, entry.balance])).toEqual([
			["2026-10-01", "Venta", "VTA-0001", 1000, 0, 1000],
			["2026-10-05", "Abono", "VTA-0001", 0, 400, 600],
			["2026-10-10", "Nota de crédito", "VTA-0001", 0, 100, 500],
			["2026-10-20", "Venta", "VTA-0002", 500, 0, 1000],
			["2026-10-20", "Abono", "VTA-0001", 0, 200, 800],
		]);
		expect(statement[4].detail).toBe("Abono · Transferencia · R-9");
		expect(statement.at(-1)?.balance).toBe(getClientAccountFigures([older, newer]).balance);
	});

	it("si la fecha de la venta se editó después de sus abonos, el cargo va primero y el saldo no queda negativo", () => {
		const moved: ClientAccountSale = { ...older, date: "2026-10-30" };
		const balances = buildClientStatement([moved]).map((entry) => entry.balance);

		expect(balances[0]).toBe(1000);
		expect(Math.min(...balances)).toBeGreaterThanOrEqual(0);
	});

	it("evita errores de decimales en el saldo corrido", () => {
		const sale: ClientAccountSale = {
			...older,
			total: 0.3,
			payments: [{ id: "x", date: "2026-10-02", amount: 0.1, method: "Efectivo" }],
			creditNotes: [],
		};

		expect(buildClientStatement([sale]).map((entry) => entry.balance)).toEqual([0.3, 0.2]);
	});

	it("resume lo facturado, abonado, acreditado, el saldo y el avance", () => {
		expect(getClientAccountFigures([older, newer])).toEqual({
			saleCount: 2,
			billed: 1500,
			paid: 600,
			credited: 100,
			balance: 800,
			progress: 47,
		});
		expect(getClientAccountFigures([])).toMatchObject({ saleCount: 0, billed: 0, progress: 0 });
	});

	it("las ventas pendientes van de la más antigua a la más nueva y sin las pagadas", () => {
		expect(getPendingSales([newer, paid, older]).map((sale) => sale.folio)).toEqual(["VTA-0001", "VTA-0002"]);
	});
});
