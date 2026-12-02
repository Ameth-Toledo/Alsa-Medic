import { describe, expect, it } from "vitest";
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
import type { ProjectForm } from "./models/project-form";
import { validateProject } from "./validate-project";

const form: ProjectForm = {
	name: "Nuevo",
	kind: "Productos",
	status: "Activo",
	client: "",
	incomeGoal: "",
	startDate: "2026-11-28",
	targetDate: "",
	notes: "",
};

describe("validación de proyectos", () => {
	it("exige nombre y clasificación", () => {
		const errors = validateProject({ ...form, name: " ", kind: "" }, []);
		expect(Object.keys(errors)).toEqual(["name", "kind"]);
	});

	it("rechaza fecha objetivo anterior y meta negativa", () => {
		const errors = validateProject(
			{ ...form, incomeGoal: "-1", targetDate: "2026-11-27" },
			[project],
		);
		expect(Object.keys(errors)).toEqual(["incomeGoal", "targetDate"]);
	});

	it("detecta nombres repetidos aunque cambien acentos, mayúsculas o espacios", () => {
		const repeated = { ...form, name: "  CLINICA    norte " };

		expect(validateProject(repeated, [project]).name).toBeDefined();
		expect(validateProject(repeated, [project], project.id).name).toBeUndefined();
	});
});
