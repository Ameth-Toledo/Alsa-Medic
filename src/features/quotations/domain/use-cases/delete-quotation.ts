import type { QuotationRepository } from "../repositories/quotation-repository";

export class DeleteQuotationUseCase {
	constructor(private readonly repository: QuotationRepository) {}

	execute(id: string): void {
		this.repository.deleteQuotation(id);
	}
}
