import type { SaleRepository } from "../repositories/sale-repository";

export class DeleteSaleUseCase {
	constructor(private readonly repository: SaleRepository) {}

	/** La API elimina también los abonos y los ingresos que generaron. */
	execute(folio: string): Promise<void> {
		return this.repository.deleteSale(folio);
	}
}
