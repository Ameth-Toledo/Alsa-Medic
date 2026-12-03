import type { Quotation } from "../models/quotation";
import type { QuotationRepository } from "../repositories/quotation-repository";
import { sortQuotations } from "../sort-quotations";

export class GetQuotationsUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(): Quotation[] {
		return sortQuotations(this.repository.getQuotations());
	}
}
