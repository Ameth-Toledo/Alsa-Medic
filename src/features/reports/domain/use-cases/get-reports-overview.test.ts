import { describe, expect, it } from "vitest";
import type { ReportsSourceRepository } from "../repositories/reports-source-repository";
import { GetReportsOverviewUseCase } from "./get-reports-overview";

const repository: ReportsSourceRepository = {
	getSource: () => ({
		businessName: "Alsa Medic",
		sales: [
			{
				folio: "VTA-0001",
				date: "2026-10-10",
				total: 1000,
				collected: 1000,
				project: "Proyecto Alpha",
			},
		],
		movements: [
			{
				id: "mov-1",
				date: "2026-10-10",
				type: "Ingreso",
				category: "Productos",
				amount: 1000,
			},
			{
				id: "mov-2",
				date: "2026-11-20",
				type: "Egreso",
				category: "Pago a proveedor",
				amount: 250,
			},
		],
		projects: [
			{
				id: "pro-1",
				number: 1,
				name: "Proyecto Alpha",
				kind: "Productos",
			},
		],
		projectExpenses: { "pro-1": 250 },
		receivables: 500,
		payables: 200,
		inventoryValue: 300,
	}),
};

describe("reporte general", () => {
	it("integra el estado de resultados y la posición financiera", () => {
		const report = new GetReportsOverviewUseCase(repository).execute(
			new Date(2026, 11, 1),
		);

		expect(report.businessName).toBe("Alsa Medic");
		expect(report.incomeStatement).toEqual({
			income: 1000,
			expenses: 250,
			profit: 750,
			margin: 75,
			movementCount: 2,
		});
		expect(report.financialPosition).toEqual({
			receivables: 500,
			payables: 200,
			inventory: 300,
			net: 300,
		});
		expect(report.incomeCategories).toEqual([
			{ category: "Productos", amount: 1000 },
		]);
		expect(report.expenseCategories).toEqual([
			{ category: "Pago a proveedor", amount: 250 },
		]);
	});

	it("integra el flujo mensual y el desempeño por proyecto", () => {
		const report = new GetReportsOverviewUseCase(repository).execute(
			new Date(2026, 11, 1),
		);

		expect(report.monthlyFlow).toEqual([
			{ month: "Jul", income: 0, expenses: 0 },
			{ month: "Ago", income: 0, expenses: 0 },
			{ month: "Sep", income: 0, expenses: 0 },
			{ month: "Oct", income: 1000, expenses: 0 },
			{ month: "Nov", income: 0, expenses: 250 },
			{ month: "Dic", income: 0, expenses: 0 },
		]);
		expect(report.flowTicks).toEqual([0, 1000]);
		expect(report.projectPerformance).toEqual([
			{
				projectId: "pro-1",
				number: 1,
				name: "Proyecto Alpha",
				kind: "Productos",
				billed: 1000,
				collected: 1000,
				expenses: 250,
				profit: 750,
			},
		]);
	});
});
