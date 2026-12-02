import { describe, expect, it } from "vitest";
import { getReportsOverviewUseCase } from "../../di/report-use-cases";

describe("reporte general", () => {
	it("integra los datos históricos de la app", () => {
		const report = getReportsOverviewUseCase.execute(new Date(2026, 11, 1));

		expect(report.businessName).toBe("Alsa Medic");
		expect(report.incomeStatement).toEqual({
			income: 3000,
			expenses: 54044,
			profit: -51044,
			margin: -1701.5,
			movementCount: 6,
		});
		expect(report.financialPosition).toEqual({
			receivables: 2700,
			payables: 26814,
			inventory: 5360,
			net: -24114,
		});
		expect(report.incomeCategories).toEqual([
			{ category: "Productos", amount: 2400 },
			{ category: "Servicios", amount: 600 },
		]);
		expect(report.expenseCategories).toEqual([
			{ category: "Pago a proveedor", amount: 54044 },
		]);
		expect(report.monthlyFlow).toEqual([
			{ month: "Jul", income: 0, expenses: 10730 },
			{ month: "Ago", income: 0, expenses: 20000 },
			{ month: "Sep", income: 0, expenses: 0 },
			{ month: "Oct", income: 3000, expenses: 0 },
			{ month: "Nov", income: 0, expenses: 8000 },
			{ month: "Dic", income: 0, expenses: 0 },
		]);
		expect(report.projectPerformance[0]).toEqual({
			projectId: "pro-1",
			number: 1,
			name: "Proyecto Alpha",
			kind: "Productos",
			billed: 2400,
			collected: 2400,
			expenses: 1327.5,
			profit: 1072.5,
		});
	});
});
