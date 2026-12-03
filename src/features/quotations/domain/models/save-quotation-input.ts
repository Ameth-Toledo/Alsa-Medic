import type { QuotationLine } from "./quotation-line";
import type { QuotationStatus } from "./quotation-status";

/** Datos ya validados para crear o actualizar una cotización. */
export interface SaveQuotationInput {
	clientId?: string;
	clientName: string;
	date: string;
	validityDays: number;
	ivaRate: number;
	status: QuotationStatus;
	lines: QuotationLine[];
	notes?: string;
}
