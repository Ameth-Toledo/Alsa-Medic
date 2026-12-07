import type { CreateSaleInput } from "../models/create-sale-input";
import type { Sale } from "../models/sale";
import type { SaleRepository } from "../repositories/sale-repository";

export class CreateSaleUseCase {
	constructor(private readonly repository: SaleRepository) {}

	/** El folio, el total y el descuento de inventario los resuelve la API al guardar. */
	execute(input: CreateSaleInput): Promise<Sale> {
		return this.repository.createSale(input);
	}
}
