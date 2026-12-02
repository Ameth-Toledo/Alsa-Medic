import type { Credit } from "../../domain/models/credit";
import type { CreditPaymentForm } from "../../domain/models/credit-payment-form";

export interface CreditPaymentFormOptions {
	credit: Credit;
	onClose: () => void;
	onSave: (form: CreditPaymentForm, credit: Credit) => void;
}
