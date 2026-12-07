import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import { createFakeProjectRepository } from "./fake-project-repository";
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
	it("relaciona ventas por id y suma las cifras", async () => {
		const { repository } = createFakeProjectRepository([project]);

		const overview = await new GetProjectsOverviewUseCase(
			repository,
			{
				getSales: async () => [
					{ ...sale, projectId: "pro-1", projectName: "Clínica Norte", total: 100, paid: 60, balance: 40 },
					{ ...sale, projectId: "pro-2", projectName: "Otro", total: 900, paid: 0, balance: 900 },
				],
			},
			{ getClients: async () => [{ id: "c1", name: "Cliente" }] },
		).execute();

		expect(overview.figures["pro-1"]).toEqual({ saleCount: 1, billed: 100, due: 40 });
		expect(overview.clients).toEqual([{ id: "c1", name: "Cliente" }]);
		expect(overview.summary).toEqual({
			total: 1,
			active: 1,
			byKind: { Productos: { count: 1, billed: 100 }, Servicios: { count: 0, billed: 0 } },
		});
	});
});
