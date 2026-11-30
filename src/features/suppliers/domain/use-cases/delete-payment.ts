import type { SupplierPayment } from "../models/supplier-payment";
import type { SupplierExpenseGateway } from "../repositories/supplier-expense-gateway";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

export class DeletePaymentUseCase {
	constructor(
		private readonly ledger: SupplierLedgerRepository,
		private readonly expenses: SupplierExpenseGateway,
	) {}

	/** Al eliminar el pago también se elimina su egreso. */
	execute(payment: SupplierPayment) {
		if (payment.transactionId) {
			this.expenses.removeExpense(payment.transactionId);
		}
		this.ledger.deletePayment(payment.id);
	}
}
