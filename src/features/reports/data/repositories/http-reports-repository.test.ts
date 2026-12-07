import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpReportsRepository } from "./http-reports-repository";

const body = {
	business_name: "Alsa Medic",
	income_statement: { income: 1750, expenses: 600, profit: 1150, margin: 65.7, movement_count: 7 },
	financial_position: { receivables: 600, payables: 195, inventory: 60, net: 465 },
	monthly_flow: [{ key: "2026-12", month: "Dic", income: 1700, expenses: 500 }],
	flow_ticks: [0, 1000, 2000],
	income_categories: [{ category: "Productos", amount: 400 }],
	expense_categories: [{ category: "Renta", amount: 100 }],
	project_performance: [
		{ project_id: "p1", number: 1, name: "Alpha", kind: "Productos", billed: 1000, collected: 400, expenses: 40, profit: 360 },
	],
};

describe("HttpReportsRepository", () => {
	it("pide los reportes con la fecha del usuario y adapta la respuesta", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(body));

		const result = await new HttpReportsRepository(http).getReports("2026-12-06");

		expect(calls).toEqual([{ method: "GET", path: "/api/v1/reports?today=2026-12-06" }]);
		expect(result.businessName).toBe("Alsa Medic");
		expect(result.incomeStatement).toEqual({ income: 1750, expenses: 600, profit: 1150, margin: 65.7, movementCount: 7 });
		expect(result.monthlyFlow).toEqual([{ month: "Dic", income: 1700, expenses: 500 }]);
		expect(result.flowTicks).toEqual([0, 1000, 2000]);
		expect(result.projectPerformance[0]).toEqual({
			projectId: "p1",
			number: 1,
			name: "Alpha",
			kind: "Productos",
			billed: 1000,
			collected: 400,
			expenses: 40,
			profit: 360,
		});
	});

	it("lanza el mensaje de la API cuando falla", async () => {
		const { http } = createRecordingHttpClient(() => failure(500, "error interno"));

		await expect(new HttpReportsRepository(http).getReports("2026-12-06")).rejects.toThrow("error interno");
	});
});
