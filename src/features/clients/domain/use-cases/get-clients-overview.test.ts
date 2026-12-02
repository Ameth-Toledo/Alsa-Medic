import { describe, expect, it } from "vitest";
import { GetClientsOverviewUseCase } from "./get-clients-overview";

describe("resumen de clientes", () => {
	it("ordena por nombre y calcula saldos y facturación", () => {
		const overview = new GetClientsOverviewUseCase(
			{
				getClients: () => [
					{ id: "cli-2", number: 2, name: "Zeta" },
					{ id: "cli-1", number: 1, name: "Alfa" },
				],
				saveClient: () => {},
			},
			{
				getSales: () => [
					{ clientName: "Alfa", total: 300, balance: 200 },
					{ clientName: "Zeta", total: 100, balance: 50 },
				],
			},
		).execute();

		expect(overview.clients.map((client) => client.name)).toEqual([
			"Alfa",
			"Zeta",
		]);
		expect(overview.figures["cli-1"]).toEqual({
			saleCount: 1,
			billed: 300,
			balance: 200,
		});
		expect(overview.summary).toEqual({
			count: 2,
			totalReceivable: 250,
			withDebt: 2,
		});
	});
});
