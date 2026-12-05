import type { Quotation } from "../../domain/models/quotation";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";

export interface QuotationModalProps {
	open: boolean;
	/** Cotización a editar; sin ella, la ventana crea una nueva. */
	quotation?: Quotation;
	onClose: () => void;
	onSave: (input: SaveQuotationInput, current?: Quotation) => void;
}
