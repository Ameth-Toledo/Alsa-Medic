import { describe, expect, it } from "vitest";
import { isProjectMovement } from "./is-project-movement";

describe("movimientos de un proyecto", () => {
	const project = { id: "pro-1", name: "Clínica Norte" };

	it("liga por id o por nombre normalizado cuando no hay id", () => {
		expect(isProjectMovement(project, { projectId: "pro-1" })).toBe(true);
		expect(isProjectMovement(project, { projectName: " clinica  NORTE " })).toBe(true);
		expect(isProjectMovement(project, { projectId: "pro-2", projectName: "Clínica Norte" })).toBe(false);
		expect(isProjectMovement(project, {})).toBe(false);
	});
});
