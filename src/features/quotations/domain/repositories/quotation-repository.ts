import type { Quotation } from "../models/quotation";
import type { QuotationStatus } from "../models/quotation-status";
import type { SaveQuotationInput } from "../models/save-quotation-input";

export interface QuotationRepository {
	getQuotations(): Promise<Quotation[]>;
	/** `undefined` si la cotización no existe. */
	getQuotation(id: string): Promise<Quotation | undefined>;
	/** El folio consecutivo lo asigna la API. */
	createQuotation(input: SaveQuotationInput): Promise<Quotation>;
	updateQuotation(id: string, input: SaveQuotationInput): Promise<Quotation>;
	changeStatus(id: string, status: QuotationStatus): Promise<Quotation>;
	deleteQuotation(id: string): Promise<void>;
}
