import { roundMoney } from "../../../../core/lib/round-money";
import type { QuotationClientStatement } from "../models/quotation-client-statement";
import type { QuotationClientSalesPort } from "../repositories/quotation-client-sales-port";
import type { QuotationRepository } from "../repositories/quotation-repository";
import { sortQuotations } from "../sort-quotations";

/** Junta las ventas (con su saldo) y las cotizaciones de un cliente. */
export class GetQuotationClientStatementUseCase {
	constructor(
		private readonly quotations: QuotationRepository,
		private readonly sales: QuotationClientSalesPort,
	) {}

	execute(clientName: string): QuotationClientStatement {
		const sales = [...this.sales.getSalesByClient(clientName)].sort((left, right) =>
			left.date.localeCompare(right.date),
		);
		const sum = (pick: (sale: (typeof sales)[number]) => number) =>
			roundMoney(sales.reduce((total, sale) => total + pick(sale), 0));

		return {
			clientName,
			sales,
			quotations: sortQuotations(
				this.quotations
					.getQuotations()
					.filter((quotation) => quotation.clientName === clientName),
			),
			billed: sum((sale) => sale.total),
			paid: sum((sale) => sale.paid),
			balance: sum((sale) => sale.balance),
		};
	}
}
