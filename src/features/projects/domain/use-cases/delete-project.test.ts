import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import { DeleteProjectUseCase } from "./delete-project";

const project: Project = {
	id: "pro-1",
	number: 1,
	name: "Clínica Norte",
	kind: "Productos",
	status: "Activo",
	incomeGoal: 0,
	createdAt: "2026-11-28",
};

describe("eliminar proyecto", () => {
	it("desliga ventas y movimientos antes de borrar el proyecto", () => {
		const calls: string[] = [];
		new DeleteProjectUseCase(
			{
				getProjects: () => [project],
				saveProject: () => {},
				deleteProject: (id) => calls.push(`proyecto ${id}`),
			},
			{
				getSales: () => [],
				renameProjectSales: () => {},
				clearProjectSales: (name) => calls.push(`ventas ${name}`),
			},
			{
				getMovements: () => [],
				unlinkProject: (id, name) => calls.push(`movimientos ${id} ${name}`),
			},
		).execute(project);

		expect(calls).toEqual([
			"ventas Clínica Norte",
			"movimientos pro-1 Clínica Norte",
			"proyecto pro-1",
		]);
	});
});
