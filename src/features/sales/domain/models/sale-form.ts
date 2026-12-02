import type { SaleConceptForm } from "./sale-concept-form";

export interface SaleForm {
	/** Id del cliente elegido. */
	client: string;
	/** Id del proyecto elegido; vacío si no hay. */
	project: string;
	date: string;
	notes: string;
	lines: SaleConceptForm[];
}
