import type { Quotation } from "../../domain/models/quotation";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";

export interface QuotationModalProps {
	open: boolean;
	/** Cotización a editar; sin ella, la ventana crea una nueva. */
	quotation?: Quotation;
	onClose: () => void;
	/** Debe lanzar si no se pudo guardar; el formulario muestra el motivo y se queda abierto. */
	onSave: (input: SaveQuotationInput, current?: Quotation) => Promise<void>;
}
