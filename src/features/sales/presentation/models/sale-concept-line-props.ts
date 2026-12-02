import type { SaleCatalogItem } from "../../domain/models/sale-catalog-item";
import type { SaleConceptForm } from "../../domain/models/sale-concept-form";
import type { SaleConceptFormErrors } from "../../domain/models/sale-concept-form-errors";

export interface SaleConceptLineProps {
	line: SaleConceptForm;
	/** Posición del renglón, empezando en 1, para las etiquetas de accesibilidad. */
	position: number;
	catalogItems: SaleCatalogItem[];
	errors?: SaleConceptFormErrors;
	onChange: (key: number, patch: Partial<SaleConceptForm>) => void;
	onCatalogChange: (key: number, catalogId: string) => void;
	onRemove: (key: number) => void;
}
