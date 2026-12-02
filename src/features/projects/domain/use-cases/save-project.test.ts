import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import type { ProjectForm } from "../models/project-form";
import type { ProjectRepository } from "../repositories/project-repository";
import { SaveProjectUseCase } from "./save-project";

const current: Project = {
	id: "pro-1",
	number: 1,
	name: "Campaña Norte",
	kind: "Productos",
	status: "Activo",
	incomeGoal: 0,
	createdAt: "2026-11-28",
};

const form: ProjectForm = {
	name: "Campaña Sur",
	kind: "Productos",
	status: "Activo",
	client: "",
	incomeGoal: "",
	startDate: "",
	targetDate: "",
	notes: "",
};

describe("guardar proyecto", () => {
	const run = (name: string) => {
		const renames: string[][] = [];
		const projects: ProjectRepository = {
			getProjects: () => [current],
			saveProject: () => {},
			deleteProject: () => {},
		};
		new SaveProjectUseCase(projects, {
			getSales: () => [],
			renameProjectSales: (from, to) => renames.push([from, to]),
			clearProjectSales: () => {},
		}).execute({ ...form, name }, current);

		return renames;
	};

	it("pide renombrar las ventas cuando cambia el nombre", () => {
		expect(run("Campaña Sur")).toEqual([["Campaña Norte", "Campaña Sur"]]);
	});

	it("no toca las ventas si el nombre no cambia", () => {
		expect(run("Campaña Norte")).toEqual([]);
	});
});
