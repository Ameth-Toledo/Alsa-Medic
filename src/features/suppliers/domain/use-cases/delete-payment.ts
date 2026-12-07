import type { SupplierPayment } from "../models/supplier-payment";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

export class DeletePaymentUseCase {
	constructor(private readonly ledger: SupplierLedgerRepository) {}

	/** La API elimina también el egreso del pago. */
	execute(payment: SupplierPayment): Promise<void> {
		return this.ledger.deletePayment(payment.id);
	}
}
