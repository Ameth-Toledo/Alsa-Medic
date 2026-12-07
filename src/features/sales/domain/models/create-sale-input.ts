import type { SaleConcept } from "./sale-concept";

export interface CreateSaleInput {
	client: string;
	clientId?: string;
	project?: string;
	projectId?: string;
	date: string;
	/** Folio de la cotización que originó la venta. */
	quotationFolio?: string;
	concepts: SaleConcept[];
	notes?: string;
}
