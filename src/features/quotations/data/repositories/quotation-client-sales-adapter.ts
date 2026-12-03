import type { QuotationClientSale } from "../../domain/models/quotation-client-sale";
import type { QuotationClientSalesPort } from "../../domain/repositories/quotation-client-sales-port";
import type { SaleRecord } from "../models/sale-record";
import type { SalesSource } from "../models/sales-source";

export class QuotationClientSalesAdapter<T extends SaleRecord>
	implements QuotationClientSalesPort
{
	constructor(
		private readonly source: SalesSource<T>,
		private readonly getBalance: (sale: T) => number,
	) {}

	getSalesByClient(clientName: string): QuotationClientSale[] {
		return this.source
			.getSales()
			.filter((sale) => sale.client === clientName)
			.map((sale) => ({
				folio: sale.folio,
				date: sale.date,
				total: sale.total,
				paid: sale.paid,
				balance: this.getBalance(sale),
			}));
	}
}
