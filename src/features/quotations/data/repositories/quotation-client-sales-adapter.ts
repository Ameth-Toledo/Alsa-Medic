import { isSameEntity } from "../../../../core/lib/is-same-entity";
import type { QuotationClientSale } from "../../domain/models/quotation-client-sale";
import type { QuotationClientSalesPort } from "../../domain/repositories/quotation-client-sales-port";

interface SaleSummary {
	folio: string;
	date: string;
	client: string;
	clientId?: string;
	total: number;
	paid: number;
}

interface SalesSource {
	getSales(): Promise<SaleSummary[]>;
}

export class QuotationClientSalesAdapter implements QuotationClientSalesPort {
	constructor(
		private readonly source: SalesSource,
		private readonly getBalance: (sale: SaleSummary) => number,
	) {}

	async getSalesByClient(clientName: string, clientId?: string): Promise<QuotationClientSale[]> {
		const target = { id: clientId ?? "", name: clientName };

		return (await this.source.getSales())
			.filter((sale) => isSameEntity(target, { id: sale.clientId, name: sale.client }))
			.map((sale) => ({
				folio: sale.folio,
				date: sale.date,
				total: sale.total,
				paid: sale.paid,
				balance: this.getBalance(sale),
			}));
	}
}
