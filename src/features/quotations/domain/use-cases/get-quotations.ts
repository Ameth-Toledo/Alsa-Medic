import { sortQuotations } from "../sort-quotations";
import type { Quotation } from "../models/quotation";
import type { QuotationRepository } from "../repositories/quotation-repository";

export class GetQuotationsUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	async execute(): Promise<Quotation[]> {
		return sortQuotations(await this.repository.getQuotations());
	}
}
