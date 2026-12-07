import type { CreditForm } from "../../domain/models/credit-form";

export interface CreditFormOptions {
	onClose: () => void;
	/** Debe lanzar si no se pudo registrar; el formulario muestra el motivo y se queda abierto. */
	onSave: (form: CreditForm) => Promise<void>;
}
