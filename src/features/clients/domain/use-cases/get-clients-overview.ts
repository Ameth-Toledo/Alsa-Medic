import { getClientFigures } from "../get-client-figures";
import { getClientsSummary } from "../get-clients-summary";
import type { ClientsOverview } from "../models/clients-overview";
import type { ClientRepository } from "../repositories/client-repository";
import type { ClientSalesPort } from "../repositories/client-sales-port";

export class GetClientsOverviewUseCase {
	constructor(
		private readonly repository: ClientRepository,
		private readonly sales: ClientSalesPort,
	) {}

	async execute(): Promise<ClientsOverview> {
		const [loaded, sales] = await Promise.all([this.repository.getClients(), this.sales.getSales()]);
		const clients = [...loaded].sort((a, b) => a.name.localeCompare(b.name, "es"));
		const figures = Object.fromEntries(
			clients.map((client) => [client.id, getClientFigures(client, sales)]),
		);

		return {
			clients,
			figures,
			summary: getClientsSummary(Object.values(figures)),
		};
	}
}
