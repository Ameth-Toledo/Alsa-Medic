import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import { createFakeProjectRepository } from "./fake-project-repository";
import { GetProjectOptionsUseCase } from "./get-project-options";

const project = (id: string, number: number): Project => ({
	id,
	number,
	name: id.toUpperCase(),
	kind: "Productos",
	status: "Activo",
	incomeGoal: 0,
	createdAt: "2026-11-28",
});

describe("opciones de proyecto", () => {
	it("entrega id y nombre en orden de folio", async () => {
		const { repository } = createFakeProjectRepository([project("b", 2), project("a", 1)]);

		await expect(new GetProjectOptionsUseCase(repository).execute()).resolves.toEqual([
			{ id: "a", name: "A" },
			{ id: "b", name: "B" },
		]);
	});
});
