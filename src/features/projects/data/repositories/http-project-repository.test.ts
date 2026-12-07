import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpProjectLedgerAdapter } from "./http-project-ledger-adapter";
import { HttpProjectRepository } from "./http-project-repository";
import { HttpProjectSalesAdapter } from "./http-project-sales-adapter";

const api = {
	id: "uuid-1",
	number: 3,
	name: "Alpha",
	kind: "Productos",
	status: "Pausado",
	client_id: "c1",
	client: "Clínica",
	income_goal: 5000,
	start_date: "2026-12-01",
	target_date: null,
	created_at: "2026-12-01T10:00:00Z",
};

describe("HttpProjectRepository", () => {
	it("adapta el proyecto de la API", async () => {
		const { http } = createRecordingHttpClient(() => ok([api]));

		const [project] = await new HttpProjectRepository(http).getProjects();

		expect(project).toEqual({
			id: "uuid-1",
			number: 3,
			name: "Alpha",
			kind: "Productos",
			status: "Pausado",
			client: "Clínica",
			clientId: "c1",
			incomeGoal: 5000,
			startDate: "2026-12-01",
			targetDate: undefined,
			notes: undefined,
			createdAt: "2026-12-01",
		});
	});

	it("manda null en lo que no se capturó y usa PUT al editar", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api));
		const repository = new HttpProjectRepository(http);
		const input = { name: "Alpha", kind: "Productos", status: "Activo", incomeGoal: 0 } as const;

		await repository.createProject(input);
		await repository.updateProject("uuid-1", input);

		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/projects",
			body: {
				name: "Alpha",
				kind: "Productos",
				status: "Activo",
				client_id: null,
				income_goal: 0,
				start_date: null,
				target_date: null,
				notes: null,
			},
		});
		expect(calls[1]).toMatchObject({ method: "PUT", path: "/api/v1/projects/uuid-1" });
	});

	it("devuelve undefined si el proyecto no existe y propaga el mensaje de un nombre repetido", async () => {
		const missing = createRecordingHttpClient(() => failure(404, "no existe"));
		await expect(new HttpProjectRepository(missing.http).getProject("x")).resolves.toBeUndefined();

		const duplicate = createRecordingHttpClient(() => failure(409, "ya existe un proyecto con ese nombre"));
		await expect(
			new HttpProjectRepository(duplicate.http).createProject({ name: "A", kind: "Productos", status: "Activo", incomeGoal: 0 }),
		).rejects.toThrow("ya existe un proyecto con ese nombre");
	});
});

describe("adaptadores de Proyectos", () => {
	it("toma de las ventas el proyecto, el total y el saldo", async () => {
		const { http } = createRecordingHttpClient(() =>
			ok([{ folio: "VTA-0001", date: "2026-12-02", client: "Clínica", project_id: "p1", project: "Alpha", total: 1000, paid: 400, balance: 600 }]),
		);

		await expect(new HttpProjectSalesAdapter(http).getSales()).resolves.toEqual([
			{ folio: "VTA-0001", date: "2026-12-02", client: "Clínica", projectId: "p1", projectName: "Alpha", total: 1000, paid: 400, balance: 600 },
		]);
	});

	it("pide al libro solo los movimientos del proyecto", async () => {
		const { http, calls } = createRecordingHttpClient(() =>
			ok([{ id: "m1", number: 4, date: "2026-12-03", type: "Egreso", amount: 40, category: "Renta", concept: "x", automatic: false, project_id: "p1", project: "Alpha" }]),
		);

		const movements = await new HttpProjectLedgerAdapter(http).getMovements("p1");

		expect(calls).toEqual([{ method: "GET", path: "/api/v1/transactions?project_id=p1" }]);
		expect(movements[0]).toMatchObject({ id: "m1", type: "Egreso", automatic: false, projectId: "p1", projectName: "Alpha" });
	});
});
