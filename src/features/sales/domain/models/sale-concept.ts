import type { SaleConceptType } from "./sale-concept-type";

export interface SaleConcept {
	description: string;
	type: SaleConceptType;
	quantity: number;
	unitPrice: number;
	/** Producto del inventario del que sale la mercancía; sin él la línea es libre. */
	productId?: string;
}
