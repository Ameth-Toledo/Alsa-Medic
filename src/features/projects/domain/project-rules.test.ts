import { describe, expect, it } from "vitest";
import { formatMoney } from "../../../core/lib/format-money";
import { seedProjects } from "../data/constants/seed-projects";
import type { ProjectForm } from "./models/project-form";
import { filterProjects, formatProjectCode, validateProject } from "./project-rules";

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

describe("reglas de proyectos", () => {
	it("genera códigos consecutivos con tres dígitos", () => {
		expect(formatProjectCode(7)).toBe("PRY-007");
	});

	it("exige nombre y clasificación", () => {
		const errors = validateProject({ ...form, name: " ", kind: "" }, []);
		expect(Object.keys(errors)).toEqual(["name", "kind"]);
	});

	it("rechaza fecha objetivo anterior, meta negativa y nombre repetido", () => {
		const errors = validateProject(
			{ ...form, name: "proyecto alpha", incomeGoal: "-1", targetDate: "2026-11-27" },
			seedProjects,
		);
		expect(Object.keys(errors)).toEqual(["name", "incomeGoal", "targetDate"]);
	});

	it("combina búsqueda sin acentos, tipo y estado", () => {
		const result = filterProjects(seedProjects, {
			query: "clinica",
			kind: "Productos",
			status: "Activo",
		});
		expect(result.map((project) => project.id)).toEqual(["pro-1"]);
	});

	it("nunca muestra menos cero", () => {
		expect(formatMoney(-0.001)).toBe("$0.00");
		expect(formatMoney(1843.25)).toBe("$1,843.25");
	});
});
