import type { Quotation } from "../models/quotation";
import type { QuotationRepository } from "../repositories/quotation-repository";

export class GetQuotationByIdUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(id: string): Quotation | undefined {
		return this.repository.getQuotations().find((quotation) => quotation.id === id);
	}
}
