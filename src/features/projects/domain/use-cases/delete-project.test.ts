import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import { DeleteProjectUseCase } from "./delete-project";
import { createFakeProjectRepository } from "./fake-project-repository";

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
	it("pide a la API eliminar el proyecto por su id; ventas y movimientos quedan sin proyecto por la base de datos", async () => {
		const { repository, calls } = createFakeProjectRepository([project]);

		await new DeleteProjectUseCase(repository).execute(project);

		expect(calls).toEqual(["eliminar pro-1"]);
	});
});
