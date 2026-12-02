import { describe, expect, it } from "vitest";
import { getIncomeStatement } from "./get-income-statement";
import type { ReportCashMovement } from "./models/report-cash-movement";

const movements: ReportCashMovement[] = [
	{
		id: "mov-1",
		date: "2026-10-02",
		type: "Ingreso",
		category: "Servicios",
		amount: 600,
	},
	{
		id: "mov-2",
		date: "2026-10-10",
		type: "Ingreso",
		category: "Productos",
		amount: 2400,
	},
	{
		id: "mov-3",
		date: "2026-10-18",
		type: "Egreso",
		category: "Pago a proveedor",
		amount: 1000,
	},
];

describe("estado de resultados base caja", () => {
	it("suma ingresos y egresos, y calcula utilidad y margen", () => {
		expect(getIncomeStatement(movements)).toEqual({
			income: 3000,
			expenses: 1000,
			profit: 2000,
			margin: 66.7,
			movementCount: 3,
		});
	});

	it("mantiene monto en cero y margen cero sin movimientos", () => {
		expect(getIncomeStatement([])).toEqual({
			income: 0,
			expenses: 0,
			profit: 0,
			margin: 0,
			movementCount: 0,
		});
	});
});
