import type { QuotationLineFormErrors } from "./quotation-line-form-errors";

export interface QuotationFormErrors {
	clientName?: string;
	date?: string;
	validityDays?: string;
	ivaRate?: string;
	lines?: string;
	/** Errores por renglón, por su `key`. */
	lineErrors: Record<number, QuotationLineFormErrors>;
}
