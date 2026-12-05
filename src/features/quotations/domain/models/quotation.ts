import type { QuotationLine } from "./quotation-line";
import type { QuotationStatus } from "./quotation-status";

export interface Quotation {
	id: string;
	folio: string;
	/** Fecha en formato AAAA-MM-DD. */
	date: string;
	/** Id del cliente registrado; vacío si es un prospecto. */
	clientId?: string;
	clientName: string;
	validityDays: number;
	/** Porcentaje de IVA (0 = sin IVA). */
	ivaRate: number;
	status: QuotationStatus;
	lines: QuotationLine[];
	notes?: string;
	/** Folio de la venta generada, si la cotización se convirtió. */
	saleFolio?: string;
}
