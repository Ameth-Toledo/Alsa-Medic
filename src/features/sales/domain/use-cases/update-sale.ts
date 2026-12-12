import { formatAmount } from "../../../../core/lib/format-amount";
import type { CreateSaleInput } from "../models/create-sale-input";
import type { Sale } from "../models/sale";
import type { SaleRepository } from "../repositories/sale-repository";
import { getSaleApplied } from "../get-sale-applied";
import { getSaleInputTotal } from "../get-sale-input-total";

export class UpdateSaleUseCase {
	constructor(private readonly repository: SaleRepository) {}

	/** Avisa de inmediato si el total nuevo no cubre lo ya abonado; la API lo vuelve a revisar. */
	async execute(sale: Sale, input: CreateSaleInput): Promise<Sale> {
		const total = getSaleInputTotal(input);
		const applied = getSaleApplied(sale);

		if (total < applied) {
			throw new Error(
				`El total (${formatAmount(total)}) no puede ser menor a lo ya abonado y acreditado (${formatAmount(applied)}).`,
			);
		}

		return this.repository.updateSale(sale.folio, input);
	}
}
