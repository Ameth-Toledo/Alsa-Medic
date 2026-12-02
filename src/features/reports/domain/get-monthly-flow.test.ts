import { describe, expect, it } from "vitest";
import { getMonthlyFlow } from "./get-monthly-flow";
import type { ReportCashMovement } from "./models/report-cash-movement";

const movements: ReportCashMovement[] = [
	{
		id: "mov-1",
		date: "2026-07-18",
		type: "Egreso",
		category: "Pago a proveedor",
		amount: 10730,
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
		date: "2026-11-25",
		type: "Egreso",
		category: "Pago a proveedor",
		amount: 8000,
	},
];

describe("flujo mensual", () => {
	it("genera los últimos seis meses, incluido el actual", () => {
		const flow = getMonthlyFlow(movements, new Date(2026, 11, 1));

		expect(flow.map((point) => point.month)).toEqual([
			"Jul",
			"Ago",
			"Sep",
			"Oct",
			"Nov",
			"Dic",
		]);
	});

	it("suma movimientos por mes y deja en cero los meses vacíos", () => {
		const flow = getMonthlyFlow(movements, new Date(2026, 11, 1));

		expect(flow).toEqual([
			{ month: "Jul", income: 0, expenses: 10730 },
			{ month: "Ago", income: 0, expenses: 0 },
			{ month: "Sep", income: 0, expenses: 0 },
			{ month: "Oct", income: 2400, expenses: 0 },
			{ month: "Nov", income: 0, expenses: 8000 },
			{ month: "Dic", income: 0, expenses: 0 },
		]);
	});
});
