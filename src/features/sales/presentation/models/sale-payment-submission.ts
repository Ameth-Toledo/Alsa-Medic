import type { RegisterSalePaymentInput } from "../../domain/models/register-sale-payment-input";

/** Lo que captura el formulario de abono: con `paymentId` corrige uno existente. */
export interface SalePaymentSubmission extends RegisterSalePaymentInput {
	paymentId?: string;
}
