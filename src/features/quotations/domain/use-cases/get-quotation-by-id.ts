import type { Quotation } from "../models/quotation";
import type { QuotationRepository } from "../repositories/quotation-repository";

export class GetQuotationByIdUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(id: string): Promise<Quotation | undefined> {
		return this.repository.getQuotation(id);
	}
}
