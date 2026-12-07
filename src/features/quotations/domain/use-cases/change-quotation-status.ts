import type { Quotation } from "../models/quotation";
import type { QuotationStatus } from "../models/quotation-status";
import type { QuotationRepository } from "../repositories/quotation-repository";

export class ChangeQuotationStatusUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(quotation: Quotation, status: QuotationStatus): Promise<Quotation> {
		return this.repository.changeStatus(quotation.id, status);
	}
}
