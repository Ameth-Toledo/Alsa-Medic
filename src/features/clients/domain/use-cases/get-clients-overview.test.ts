import { describe, expect, it } from "vitest";
import { GetClientsOverviewUseCase } from "./get-clients-overview";

const unused = async () => {
	throw new Error("no se usa");
};

describe("resumen de clientes", () => {
	it("ordena por nombre y calcula saldos y facturación", async () => {
		const overview = await new GetClientsOverviewUseCase(
			{
				getClients: async () => [
					{ id: "cli-2", number: 2, name: "Zeta" },
					{ id: "cli-1", number: 1, name: "Alfa" },
				],
				createClient: unused,
				updateClient: unused,
			},
			{
				getSales: async () => [
					{ clientId: "cli-1", clientName: "Alfa", total: 300, balance: 200 },
					{ clientId: "cli-2", clientName: "Zeta", total: 100, balance: 50 },
				],
			},
		).execute();

		expect(overview.clients.map((client) => client.name)).toEqual(["Alfa", "Zeta"]);
		expect(overview.figures["cli-1"]).toEqual({ saleCount: 1, billed: 300, balance: 200 });
		expect(overview.summary).toEqual({ count: 2, totalReceivable: 250, withDebt: 2 });
	});

	it("falla entera si la API de ventas falla, para no mostrar saldos en cero", async () => {
		const useCase = new GetClientsOverviewUseCase(
			{ getClients: async () => [], createClient: unused, updateClient: unused },
			{
				getSales: async () => {
					throw new Error("sin conexión");
				},
			},
		);

		await expect(useCase.execute()).rejects.toThrow("sin conexión");
	});
});
