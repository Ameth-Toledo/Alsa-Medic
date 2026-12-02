import { describe, expect, it } from "vitest";
import type { ReportsOverview } from "../../domain/models/reports-overview";
import { buildReportsCsv } from "./build-reports-csv";

const report: ReportsOverview = {
	businessName: "Alsa Medic",
	incomeStatement: {
		income: 1000,
		expenses: 250,
		profit: 750,
		margin: 75,
		movementCount: 2,
	},
	financialPosition: {
		receivables: 500,
		payables: 200,
		inventory: 300,
		net: 300,
	},
	monthlyFlow: [],
	flowTicks: [0, 1000],
	incomeCategories: [{ category: "Servicios, consultas", amount: 1000 }],
	expenseCategories: [{ category: "Pago a proveedor", amount: 250 }],
	projectPerformance: [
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
	],
};

describe("CSV de reportes", () => {
	it("incluye BOM, secciones y valores del reporte", () => {
		const csv = buildReportsCsv(report);

		expect(csv.startsWith("\uFEFF")).toBe(true);
		expect(csv).toContain("Estado de resultados (base caja)");
		expect(csv).toContain("Posición financiera");
		expect(csv).toContain("Desempeño por proyecto");
		expect(csv).toContain("Proyecto Alpha");
	});

	it("escapa celdas con comas", () => {
		const csv = buildReportsCsv(report);

		expect(csv).toContain('"Servicios, consultas",1000.00');
	});
});
