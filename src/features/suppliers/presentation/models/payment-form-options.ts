import type { PaymentForm } from "../../domain/models/payment-form";

/** Lo que necesita el formulario de pago, sin importar quién lo pinte. */
export interface PaymentFormOptions {
	balance: number;
	onClose: () => void;
	onSave: (form: PaymentForm) => void;
}
