import type { PaymentForm } from "../../domain/models/payment-form";

/** Lo que necesita el formulario de pago, sin importar quién lo pinte. */
export interface PaymentFormOptions {
	balance: number;
	onClose: () => void;
	/** Debe lanzar si no se pudo registrar; el formulario muestra el motivo y se queda abierto. */
	onSave: (form: PaymentForm) => Promise<void>;
}
