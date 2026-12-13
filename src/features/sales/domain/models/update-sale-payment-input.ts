import type { RegisterSalePaymentInput } from "./register-sale-payment-input";

/** Reemplaza los datos de un abono; sin `projectId` el ingreso queda sin proyecto. */
export interface UpdateSalePaymentInput extends RegisterSalePaymentInput {
	paymentId: string;
}
