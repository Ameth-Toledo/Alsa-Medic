import { describe, expect, it } from "vitest";
import { getProjectPerformance } from "./get-project-performance";
import type { ReportProject } from "./models/report-project";
import type { ReportSale } from "./models/report-sale";

const projects: ReportProject[] = [
	{ id: "pro-2", number: 2, name: "Proyecto Beta", kind: "Servicios" },
	{ id: "pro-1", number: 1, name: "Proyecto Alpha", kind: "Productos" },
];
const sales: ReportSale[] = [
	{
		folio: "VTA-0009",
		date: "2026-10-10",
		total: 2400,
		collected: 2400,
		project: "proyecto alpha",
	},
	{
		folio: "VTA-0010",
		date: "2026-10-14",
		total: 1500,
		collected: 0,
	},
];

describe("desempeño por proyecto", () => {
	it("calcula facturado, cobrado, egresos y utilidad por proyecto", () => {
		expect(
			getProjectPerformance(projects, sales, { "pro-1": 1327.5 }),
		).toEqual([
			{
				projectId: "pro-1",
				number: 1,
				name: "Proyecto Alpha",
				kind: "Productos",
				billed: 2400,
				collected: 2400,
				expenses: 1327.5,
				profit: 1072.5,
			},
			{
				projectId: "pro-2",
				number: 2,
				name: "Proyecto Beta",
				kind: "Servicios",
				billed: 0,
				collected: 0,
				expenses: 0,
				profit: 0,
			},
		]);
	});
});
