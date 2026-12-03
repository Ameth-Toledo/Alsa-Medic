import type { Quotation } from "../../domain/models/quotation";

/** Ventana abierta: nueva (sin cotización) o edición. */
export interface QuotationModalState {
	open: boolean;
	quotation?: Quotation;
}
