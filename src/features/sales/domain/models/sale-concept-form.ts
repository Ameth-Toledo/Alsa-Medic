import type { SaleConceptType } from "./sale-concept-type";

/** Un renglón del formulario; los números viajan como texto hasta validarse. */
export interface SaleConceptForm {
	key: number;
	/** `manual` o el id de un artículo del catálogo. */
	catalogId: string;
	description: string;
	type: SaleConceptType;
	quantity: string;
	unitPrice: string;
}
