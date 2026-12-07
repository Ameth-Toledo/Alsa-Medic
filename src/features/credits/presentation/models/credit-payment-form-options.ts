import type { Credit } from "../../domain/models/credit";
import type { CreditPaymentForm } from "../../domain/models/credit-payment-form";

export interface CreditPaymentFormOptions {
	credit: Credit;
	onClose: () => void;
	/** Debe lanzar si no se pudo registrar; el formulario muestra el motivo y se queda abierto. */
	onSave: (form: CreditPaymentForm, credit: Credit) => Promise<void>;
}
