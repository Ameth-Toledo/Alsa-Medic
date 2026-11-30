import { describe, expect, it } from "vitest";
import { seedProjects } from "../data/constants/seed-projects";
import type { Sale } from "../../sales/domain/models/sale";
import type { ProjectForm } from "./models/project-form";
import {
	filterProjects,
	formatProjectCode,
	getProjectSales,
	validateProject,
} from "./project-rules";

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

	it("detecta nombres repetidos aunque cambien acentos, mayúsculas o espacios", () => {
		const [first] = seedProjects;
		const name = `  ${first.name.toUpperCase().replace(" ", "   ")} `;

		expect(validateProject({ ...form, name }, seedProjects).name).toBeDefined();
		expect(validateProject({ ...form, name }, seedProjects, first.id).name).toBeUndefined();
	});

	it("relaciona ventas con el proyecto con el nombre normalizado", () => {
		const [project] = seedProjects;
		const sale: Sale = {
			folio: "VTA-9001",
			date: "2026-11-28",
			client: "Cliente",
			project: ` ${project.name.toLowerCase()}  `,
			concepts: [],
			total: 100,
			paid: 0,
		};

		expect(getProjectSales(project, [sale])).toEqual([sale]);
	});
});
