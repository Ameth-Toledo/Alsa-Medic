import type { QuotationFormOptions } from "../models/quotation-form-options";
import type { QuotationClientsPort } from "../repositories/quotation-clients-port";
import type { QuotationProductsPort } from "../repositories/quotation-products-port";

export class GetQuotationFormOptionsUseCase {
	constructor(
		private readonly clients: QuotationClientsPort,
		private readonly products: QuotationProductsPort,
	) {}

	execute(): QuotationFormOptions {
		const byName = <T extends { name: string }>(items: T[]) =>
			[...items].sort((left, right) => left.name.localeCompare(right.name, "es"));
		return {
			clients: byName(this.clients.getClients()),
			products: byName(this.products.getProducts()),
		};
	}
}
