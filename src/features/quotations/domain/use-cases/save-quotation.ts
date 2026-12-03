import { getNextQuotationFolio } from "../get-next-quotation-folio";
import type { Quotation } from "../models/quotation";
import type { SaveQuotationInput } from "../models/save-quotation-input";
import type { QuotationRepository } from "../repositories/quotation-repository";

/** Crea una cotización con folio consecutivo o actualiza la existente. */
export class SaveQuotationUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(input: SaveQuotationInput, current?: Quotation): Quotation {
		const existing = this.repository.getQuotations();
		const quotation: Quotation = current
			? { ...current, ...input }
			: {
					...input,
					id: `cot-${Date.now().toString(36)}`,
					folio: getNextQuotationFolio(existing),
				};

		this.repository.saveQuotation(quotation);
		return quotation;
	}
}
