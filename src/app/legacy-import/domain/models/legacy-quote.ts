import type { LegacyQuoteItem } from "./legacy-quote-item";

export interface LegacyQuote {
	id: string;
	folio: string;
	num?: number;
	createdAt?: string;
	clientId?: string;
	clientName: string;
	date: string;
	/** Días de vigencia. */
	validez?: number;
	ivaRate?: number;
	notes?: string;
	status?: string;
	items: LegacyQuoteItem[];
	saleId?: string;
}
