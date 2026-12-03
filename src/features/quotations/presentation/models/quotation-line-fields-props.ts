import type { QuotationLineForm } from "../../domain/models/quotation-line-form";
import type { QuotationLineFormErrors } from "../../domain/models/quotation-line-form-errors";
import type { QuotationProduct } from "../../domain/models/quotation-product";

export interface QuotationLineFieldsProps {
	line: QuotationLineForm;
	/** Posición del renglón, empezando en 1, para las etiquetas de accesibilidad. */
	position: number;
	products: QuotationProduct[];
	errors?: QuotationLineFormErrors;
	canRemove: boolean;
	onChange: (key: number, patch: Partial<QuotationLineForm>) => void;
	onProductChange: (key: number, productId: string) => void;
	onRemove: (key: number) => void;
}
