import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import type { PaymentForm } from "../models/payment-form";
import type { Supplier } from "../models/supplier";
import type { SupplierExpenseGateway } from "../repositories/supplier-expense-gateway";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import { getSupplierBalance } from "../get-supplier-balance";
import { validatePayment } from "../validate-payment";

export class RegisterPaymentUseCase {
	constructor(
		private readonly ledger: SupplierLedgerRepository,
		private readonly expenses: SupplierExpenseGateway,
	) {}

	/** El pago baja el saldo y genera su egreso; si algo falla no queda ninguno. */
	execute(supplier: Supplier, form: PaymentForm) {
		const { balance } = getSupplierBalance(
			supplier.id,
			this.ledger.getPurchases(),
			this.ledger.getPayments(),
		);
		if (Object.keys(validatePayment(form, balance)).length > 0) {
			throw new Error("El pago no es válido.");
		}

		const amount = roundMoney(parseAmount(form.amount));
		const transactionId = this.expenses.registerExpense({
			date: form.date,
			amount,
			concept: `Pago a ${supplier.name}`,
		});

		try {
			this.ledger.savePayment({
				id: `pag-${transactionId}`,
				supplierId: supplier.id,
				date: form.date,
				amount,
				method: form.method,
				reference: form.reference.trim() || undefined,
				transactionId,
			});
		} catch (error) {
			this.expenses.removeExpense(transactionId);
			throw error;
		}
	}
}
