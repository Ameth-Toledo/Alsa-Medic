import { describe, expect, it } from "vitest";
import type { Sale } from "../../../sales/domain/models/sale";
import type { SaleRepository } from "../../../sales/domain/repositories/sale-repository";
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

const sale = (folio: string, project?: string): Sale => ({
	folio,
	date: "2026-11-28",
	client: "Cliente",
	project,
	concepts: [],
	total: 100,
	paid: 0,
});

describe("guardar proyecto", () => {
	it("propaga el cambio de nombre solo a las ventas del proyecto", () => {
		const saved: Sale[] = [];
		const projects: ProjectRepository = {
			getProjects: () => [current],
			saveProject: () => {},
			deleteProject: () => {},
		};
		const sales = {
			getSales: () => [
				sale("VTA-1", "Campaña Norte"),
				sale("VTA-2", "  campana   NORTE "),
				sale("VTA-3", "Otro proyecto"),
				sale("VTA-4"),
			],
			saveSale: (item: Sale) => saved.push(item),
		} as unknown as SaleRepository;

		new SaveProjectUseCase(projects, sales).execute(form, current);

		expect(saved.map((item) => [item.folio, item.project])).toEqual([
			["VTA-1", "Campaña Sur"],
			["VTA-2", "Campaña Sur"],
		]);
	});
});
