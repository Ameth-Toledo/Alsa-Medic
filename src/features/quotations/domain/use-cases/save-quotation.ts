import type { Quotation } from "../models/quotation";
import type { SaveQuotationInput } from "../models/save-quotation-input";
import type { QuotationRepository } from "../repositories/quotation-repository";

/** Crea una cotización (la API le da el folio consecutivo) o actualiza la existente. */
export class SaveQuotationUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(input: SaveQuotationInput, current?: Quotation): Promise<Quotation> {
		return current
			? this.repository.updateQuotation(current.id, input)
			: this.repository.createQuotation(input);
	}
}
