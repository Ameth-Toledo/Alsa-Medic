import { roundMoney } from "../../../../core/lib/format-money";
import { parseAmount } from "../../../../core/lib/text";
import type { TransactionRepository } from "../../../transactions/domain/repositories/transaction-repository";
import type { PaymentForm } from "../models/purchase-form";
import type { Supplier } from "../models/supplier";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import { getSupplierBalance, validatePayment } from "../supplier-rules";

export class RegisterPaymentUseCase {
	constructor(
		private readonly ledger: SupplierLedgerRepository,
		private readonly transactions: TransactionRepository,
	) {}

	/** El pago baja el saldo y genera su egreso. */
	execute(supplier: Supplier, form: PaymentForm) {
		const { balance } = getSupplierBalance(
			supplier.id,
			this.ledger.getPurchases(),
			this.ledger.getPayments(),
		);
		if (Object.keys(validatePayment(form, balance)).length > 0) {
			throw new Error("El pago no es válido.");
		}

		const number =
			Math.max(
				0,
				...this.transactions.getTransactions().map((item) => item.number),
			) + 1;
		const amount = roundMoney(parseAmount(form.amount));
		const transactionId = `mov-${number}`;

		this.transactions.saveTransaction({
			id: transactionId,
			number,
			date: form.date,
			type: "Egreso",
			amount,
			category: "Pago a proveedor",
			concept: `Pago a ${supplier.name}`,
			automatic: true,
		});
		this.ledger.savePayment({
			id: `pag-${transactionId}`,
			supplierId: supplier.id,
			date: form.date,
			amount,
			method: form.method,
			reference: form.reference.trim() || undefined,
			transactionId,
		});
	}
}
