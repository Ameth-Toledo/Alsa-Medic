import type { SalePaymentIncomeRepository } from "../repositories/sale-payment-income-repository";
import type { SaleRepository } from "../repositories/sale-repository";

export class DeleteSaleUseCase {
	constructor(
		private readonly sales: SaleRepository,
		private readonly incomes: SalePaymentIncomeRepository,
	) {}

	execute(folio: string) {
		this.sales.deleteSale(folio);
		this.incomes.deleteBySaleFolio(folio);
	}
}
