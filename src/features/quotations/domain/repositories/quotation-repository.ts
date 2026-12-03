import type { Quotation } from "../models/quotation";

export interface QuotationRepository {
	getQuotations(): Quotation[];
	saveQuotation(quotation: Quotation): void;
	deleteQuotation(id: string): void;
}
