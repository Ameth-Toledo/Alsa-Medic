import { describe, expect, it } from "vitest";
import { ProjectSalesAdapter } from "./project-sales-adapter";

const stored = [
	{ folio: "VTA-1", project: "Campaña Norte", total: 100 },
	{ folio: "VTA-2", project: "  campana   NORTE ", total: 100 },
	{ folio: "VTA-3", project: "Otro proyecto", total: 100 },
	{ folio: "VTA-4", project: undefined, total: 100 },
];

describe("adaptador de ventas de proyectos", () => {
	it("propaga el cambio de nombre solo a las ventas del proyecto", () => {
		const saved: typeof stored = [];
		const adapter = new ProjectSalesAdapter(
			{ getSales: () => stored, saveSale: (sale) => saved.push(sale as (typeof stored)[number]) },
			(sale) => sale.total,
		);

		adapter.renameProjectSales("Campaña Norte", "Campaña Sur");

		expect(saved.map((sale) => [sale.folio, sale.project])).toEqual([
			["VTA-1", "Campaña Sur"],
			["VTA-2", "Campaña Sur"],
		]);
	});
});
