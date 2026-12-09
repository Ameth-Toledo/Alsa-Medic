import type { LegacySaleItem } from "./legacy-sale-item";
import type { LegacySaleMovement } from "./legacy-sale-movement";

export interface LegacySale {
	id: string;
	folio: string;
	/** Folio de cotización con el que se imprime la venta, ej. COT-001-05. */
	quote?: string;
	quoteSeq?: number;
	/** Folio de la cotización de la que nació la venta. */
	quoteOrigin?: string;
	clientId?: string;
	projectId?: string;
	date: string;
	items: LegacySaleItem[];
	movs?: LegacySaleMovement[];
	notes?: string;
}
