import type { PaymentForm } from "../../domain/models/payment-form";
import type { Supplier } from "../../domain/models/supplier";

export interface PaymentModalProps {
	supplier: Supplier;
	balance: number;
	onClose: () => void;
	onSave: (form: PaymentForm) => void;
}
