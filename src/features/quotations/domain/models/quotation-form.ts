import type { QuotationLineForm } from "./quotation-line-form";
import type { QuotationStatus } from "./quotation-status";

export interface QuotationForm {
	/** Id del cliente registrado; vacío para un prospecto. */
	clientId: string;
	clientName: string;
	date: string;
	validityDays: string;
	ivaRate: string;
	status: QuotationStatus;
	notes: string;
	lines: QuotationLineForm[];
}
