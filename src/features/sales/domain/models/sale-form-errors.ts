import type { SaleConceptFormErrors } from "./sale-concept-form-errors";

export interface SaleFormErrors {
	client?: string;
	date?: string;
	concepts?: string;
	/** Errores por renglón, por su `key`. */
	lines: Record<number, SaleConceptFormErrors>;
}
