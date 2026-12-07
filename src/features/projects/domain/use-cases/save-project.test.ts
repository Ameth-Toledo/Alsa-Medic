import { describe, expect, it } from "vitest";
import type { Project } from "../models/project";
import type { ProjectForm } from "../models/project-form";
import { createFakeProjectRepository } from "./fake-project-repository";
import { buildProjectInput, SaveProjectUseCase } from "./save-project";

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
	name: "  Campaña Sur ",
	kind: "Servicios",
	status: "Pausado",
	client: "cli-uuid",
	incomeGoal: "1,500.50",
	startDate: "2026-12-01",
	targetDate: "",
	notes: "  ",
};

describe("guardar proyecto", () => {
	it("limpia el formulario y manda el id del cliente, no su nombre", () => {
		expect(buildProjectInput(form)).toEqual({
			name: "Campaña Sur",
			kind: "Servicios",
			status: "Pausado",
			clientId: "cli-uuid",
			incomeGoal: 1500.5,
			startDate: "2026-12-01",
			targetDate: undefined,
			notes: undefined,
		});
	});

	it("crea cuando no hay proyecto actual", async () => {
		const { repository, calls } = createFakeProjectRepository();

		await new SaveProjectUseCase(repository).execute(form);

		expect(calls).toEqual(["crear Campaña Sur"]);
	});

	it("actualiza por id al editar; renombrar no toca las ventas porque ya apuntan al id", async () => {
		const { repository, calls } = createFakeProjectRepository([current]);

		const saved = await new SaveProjectUseCase(repository).execute(form, current);

		expect(calls).toEqual(["actualizar pro-1 Campaña Sur"]);
		expect(saved).toMatchObject({ id: "pro-1", name: "Campaña Sur" });
	});
});
