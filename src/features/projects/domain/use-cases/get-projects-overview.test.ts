import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import { GetProjectsOverviewUseCase } from "./get-projects-overview";

const project: Project = {
	id: "pro-1",
	number: 1,
	name: "Clínica Norte",
	kind: "Productos",
	status: "Activo",
	incomeGoal: 0,
	createdAt: "2026-11-28",
};

const sale = { folio: "VTA-1", date: "2026-11-01", client: "Cliente" };

describe("resumen de proyectos", () => {
	it("relaciona ventas por nombre normalizado y suma las cifras", () => {
		const overview = new GetProjectsOverviewUseCase(
			{ getProjects: () => [project], saveProject: () => {}, deleteProject: () => {} },
			{
				getSales: () => [
					{ ...sale, projectName: " clinica  NORTE ", total: 100, paid: 60, balance: 40 },
					{ ...sale, projectName: "Otro", total: 900, paid: 0, balance: 900 },
				],
				renameProjectSales: () => {},
				clearProjectSales: () => {},
			},
		).execute();

		expect(overview.figures["pro-1"]).toEqual({ saleCount: 1, billed: 100, due: 40 });
		expect(overview.summary).toEqual({
			total: 1,
			active: 1,
			byKind: { Productos: { count: 1, billed: 100 }, Servicios: { count: 0, billed: 0 } },
		});
	});
});
