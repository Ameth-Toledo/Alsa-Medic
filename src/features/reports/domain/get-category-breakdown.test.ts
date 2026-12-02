import { describe, expect, it } from "vitest";
import { getCategoryBreakdown } from "./get-category-breakdown";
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
		date: "2026-10-20",
		type: "Ingreso",
		category: "Productos",
		amount: 100,
	},
	{
		id: "mov-4",
		date: "2026-10-18",
		type: "Egreso",
		category: "Pago a proveedor",
		amount: 1000,
	},
];

describe("desglose por categoría", () => {
	it("agrupa, suma y ordena de mayor a menor", () => {
		expect(getCategoryBreakdown(movements, "Ingreso")).toEqual([
			{ category: "Productos", amount: 2500 },
			{ category: "Servicios", amount: 600 },
		]);
	});

	it("solo incluye movimientos del tipo solicitado", () => {
		expect(getCategoryBreakdown(movements, "Egreso")).toEqual([
			{ category: "Pago a proveedor", amount: 1000 },
		]);
	});

	it("devuelve una lista vacía sin movimientos", () => {
		expect(getCategoryBreakdown([], "Ingreso")).toEqual([]);
	});
});
