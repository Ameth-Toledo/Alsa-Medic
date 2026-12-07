import type { Sale } from "../models/sale";
import type { SaleRepository } from "../repositories/sale-repository";

export class GetSaleByFolioUseCase {
	constructor(private readonly repository: SaleRepository) {}

	execute(folio: string): Promise<Sale | undefined> {
		return this.repository.getSaleByFolio(folio);
	}
}
