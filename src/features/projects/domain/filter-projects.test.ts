import { describe, expect, it } from "vitest";
import { filterProjects } from "./filter-projects";
import type { Project } from "./models/project";

const project: Project = {
	id: "pro-1",
	number: 1,
	name: "Clínica Norte",
	kind: "Productos",
	status: "Activo",
	client: "Hospital",
	incomeGoal: 0,
	createdAt: "2026-11-28",
};

describe("filtros de proyectos", () => {
	it("combina búsqueda sin acentos, tipo y estado", () => {
		const other: Project = { ...project, id: "pro-2", kind: "Servicios" };

		expect(
			filterProjects([project, other], { query: "clinica", kind: "Productos", status: "Activo" }),
		).toEqual([project]);
	});
});
