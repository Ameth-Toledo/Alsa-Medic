import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpDashboardRepository } from "./http-dashboard-repository";

const body = {
	overview: {
		banks: 1150,
		receivables: 600,
		payables: 195,
		credits: 750,
		inventory: 60,
		invested_historical: 395,
		clients_count: 1,
		suppliers_count: 1,
		projected_available: 805,
		patrimony: 865,
		utilities: 470,
	},
	monthly_flow: [{ key: "2026-12", month: "Dic", income: 1700, expenses: 500 }],
	revenue_mix: [
		{ category: "Productos", value: 46.2 },
		{ category: "Servicios", value: 53.8 },
	],
	accounts_receivable: [{ client_id: "c1", client: "Clínica San Rafael", balance: 600 }],
	recent_sales: [{ folio: "VTA-0001", client: "Clínica San Rafael", total: 1000, balance: 600, status: "Pendiente" }],
	low_stock: [{ id: "p1", name: "Jeringas", stock: 6, minimum: 8 }],
};

describe("HttpDashboardRepository", () => {
	it("hace una sola petición y adapta cada panel a los nombres del frontend", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(body));

		const result = await new HttpDashboardRepository(http).getDashboard("2026-12-06");

		expect(calls).toEqual([{ method: "GET", path: "/api/v1/dashboard?today=2026-12-06" }]);
		expect(result.overview).toMatchObject({ banks: 1150, investedHistorical: 395, projectedAvailable: 805, patrimony: 865, utilities: 470 });
		expect(result.monthlyFlow).toEqual([{ month: "Dic", income: 1700, expenses: 500 }]);
		expect(result.revenueMix).toEqual(body.revenue_mix);
		expect(result.accountsReceivable).toEqual([{ cliente: "Clínica San Rafael", saldo: 600 }]);
		expect(result.recentSales).toEqual([
			{ folio: "VTA-0001", cliente: "Clínica San Rafael", total: 1000, saldo: 600, estado: "Pendiente" },
		]);
		expect(result.lowStock).toEqual([{ name: "Jeringas", stock: 6, minimum: 8 }]);
	});

	it("lanza el mensaje de la API cuando falla", async () => {
		const { http } = createRecordingHttpClient(() => failure(400, "today debe tener el formato AAAA-MM-DD"));

		await expect(new HttpDashboardRepository(http).getDashboard("x")).rejects.toThrow("AAAA-MM-DD");
	});
});
