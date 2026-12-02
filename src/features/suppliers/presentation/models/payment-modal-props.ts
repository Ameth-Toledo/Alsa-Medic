import type { Supplier } from "../../domain/models/supplier";
import type { PaymentFormOptions } from "./payment-form-options";

export interface PaymentModalProps extends PaymentFormOptions {
	supplier: Supplier;
}
