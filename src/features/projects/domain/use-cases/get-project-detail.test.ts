import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import type { ProjectMovement } from "../models/project-movement";
import type { ProjectSale } from "../models/project-sale";
import { createFakeProjectRepository } from "./fake-project-repository";
import { GetProjectDetailUseCase } from "./get-project-detail";

const project: Project = {
	id: "pro-1",
	number: 1,
	name: "Clínica Norte",
	kind: "Productos",
	status: "Activo",
	incomeGoal: 10000,
	createdAt: "2026-11-28",
};

const sale = (patch: Partial<ProjectSale>): ProjectSale => ({
	folio: "VTA-1",
	date: "2026-11-01",
	client: "Cliente",
	projectName: "clinica norte",
	total: 1000,
	paid: 1000,
	balance: 0,
	...patch,
});

const movement = (patch: Partial<ProjectMovement>): ProjectMovement => ({
	id: "mov-1",
	number: 1,
	date: "2026-11-02",
	type: "Egreso",
	amount: 100,
	concept: "",
	category: "Logística",
	automatic: false,
	projectId: "pro-1",
	...patch,
});

function build() {
	const { repository } = createFakeProjectRepository([project]);

	return new GetProjectDetailUseCase(
		repository,
		{
			getSales: async () => [
				sale({ folio: "VTA-1" }),
				sale({ folio: "VTA-2", date: "2026-11-05" }),
				sale({ folio: "VTA-3", projectName: "Otro" }),
			],
		},
		{
			getMovements: async () => [
				movement({ id: "a", number: 1 }),
				movement({ id: "b", number: 2, projectId: undefined, projectName: "Clínica Norte" }),
				movement({ id: "c", number: 3, projectId: "pro-2" }),
			],
		},
		{ getClients: async () => [{ id: "c1", name: "Cliente" }] },
	);
}

describe("detalle de proyecto", () => {
	it("trae solo lo suyo, ordenado, con sus cifras", async () => {
		const detail = await build().execute("pro-1");

		expect(detail?.sales.map((item) => item.folio)).toEqual(["VTA-2", "VTA-1"]);
		expect(detail?.movements.map((item) => item.id)).toEqual(["b", "a"]);
		expect(detail?.figures).toMatchObject({ billed: 2000, collected: 2000, expenses: 200, profit: 1800 });
	});

	it("devuelve undefined si el proyecto no existe", async () => {
		await expect(build().execute("pro-9")).resolves.toBeUndefined();
	});
});
