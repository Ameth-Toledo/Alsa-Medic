import type { ClientSale } from "../../domain/models/client-sale";
import type { ClientSalesPort } from "../../domain/repositories/client-sales-port";
import type { SaleRecord } from "../models/sale-record";
import type { SalesSource } from "../models/sales-source";

export class ClientSalesAdapter<T extends SaleRecord> implements ClientSalesPort {
	constructor(
		private readonly source: SalesSource<T>,
		private readonly getBalance: (sale: T) => number,
	) {}

	getSales(): ClientSale[] {
		return this.source.getSales().map((sale) => ({
			clientName: sale.client,
			total: sale.total,
			balance: this.getBalance(sale),
		}));
	}
}
