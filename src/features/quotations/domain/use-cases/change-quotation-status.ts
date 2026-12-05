import type { Quotation } from "../models/quotation";
import type { QuotationStatus } from "../models/quotation-status";
import type { QuotationRepository } from "../repositories/quotation-repository";

export class ChangeQuotationStatusUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(quotation: Quotation, status: QuotationStatus): Quotation {
		const updated = { ...quotation, status };
		this.repository.saveQuotation(updated);
		return updated;
	}
}
