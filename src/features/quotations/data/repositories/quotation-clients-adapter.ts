import type { QuotationClient } from "../../domain/models/quotation-client";
import type { QuotationClientsPort } from "../../domain/repositories/quotation-clients-port";

interface ClientsSource {
	getClients(): Promise<{ id: string; name: string }[]>;
}

export class QuotationClientsAdapter implements QuotationClientsPort {
	constructor(private readonly source: ClientsSource) {}

	async getClients(): Promise<QuotationClient[]> {
		return (await this.source.getClients()).map(({ id, name }) => ({ id, name }));
	}
}
