import { buildClientStatement } from "../build-client-statement";
import { getClientAccountFigures } from "../get-client-account-figures";
import { getPendingSales } from "../get-pending-sales";
import type { ClientDetail } from "../models/client-detail";
import type { ClientAccountPort } from "../repositories/client-account-port";
import type { ClientRepository } from "../repositories/client-repository";

export class GetClientDetailUseCase {
	constructor(
		private readonly clients: ClientRepository,
		private readonly account: ClientAccountPort,
	) {}

	/** `undefined` si el cliente no existe. */
	async execute(clientId: string): Promise<ClientDetail | undefined> {
		const client = (await this.clients.getClients()).find((item) => item.id === clientId);
		if (!client) return undefined;

		const sales = await this.account.getSalesByClient(client);

		return {
			client,
			figures: getClientAccountFigures(sales),
			sales,
			payments: sales
				.flatMap((sale) => sale.payments.map((payment) => ({ ...payment, saleFolio: sale.folio })))
				.sort((left, right) => right.date.localeCompare(left.date)),
			statement: buildClientStatement(sales),
			pendingSales: getPendingSales(sales),
		};
	}
}
