import { describe, expect, it } from "vitest";
import { ProjectSalesAdapter } from "./project-sales-adapter";

const sale = (folio: string, project: string | undefined) => ({
	folio,
	date: "2026-11-01",
	client: "Cliente",
	project,
	total: 100,
	paid: 60,
});

const stored = [
	sale("VTA-1", "Campaña Norte"),
	sale("VTA-2", "  campana   NORTE "),
	sale("VTA-3", "Otro proyecto"),
	sale("VTA-4", undefined),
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

	it("desliga las ventas del proyecto sin tocar las demás", () => {
		const saved: typeof stored = [];
		const adapter = new ProjectSalesAdapter(
			{ getSales: () => stored, saveSale: (item) => saved.push(item) },
			(item) => item.total,
		);

		adapter.clearProjectSales("Campaña Norte");

		expect(saved.map((item) => [item.folio, item.project])).toEqual([
			["VTA-1", undefined],
			["VTA-2", undefined],
		]);
	});

	it("entrega pagado y saldo calculado por quien compone", () => {
		const [first] = new ProjectSalesAdapter(
			{ getSales: () => stored, saveSale: () => {} },
			() => 40,
		).getSales();

		expect(first).toMatchObject({ folio: "VTA-1", paid: 60, balance: 40, projectName: "Campaña Norte" });
	});
});
