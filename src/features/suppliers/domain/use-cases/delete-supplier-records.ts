import type { TransactionRepository } from "../../../transactions/domain/repositories/transaction-repository";
import type { Purchase } from "../models/purchase";
import type { SupplierPayment } from "../models/supplier-payment";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../repositories/supplier-repository";
import { getPurchaseTotal, getSupplierBalance } from "../supplier-rules";

/** Una compra no se elimina si lo pagado quedaría por encima de lo comprado. */
export function canDeletePurchase(
	purchase: Purchase,
	purchases: Purchase[],
	payments: SupplierPayment[],
) {
	const { balance } = getSupplierBalance(
		purchase.supplierId,
		purchases,
		payments,
	);
	return balance >= getPurchaseTotal(purchase);
}

export class DeletePurchaseUseCase {
	constructor(private readonly ledger: SupplierLedgerRepository) {}

	execute(purchase: Purchase) {
		if (
			!canDeletePurchase(
				purchase,
				this.ledger.getPurchases(),
				this.ledger.getPayments(),
			)
		) {
			throw new Error("Primero elimina el pago correspondiente.");
		}
		this.ledger.deletePurchase(purchase.id);
	}
}

export class DeletePaymentUseCase {
	constructor(
		private readonly ledger: SupplierLedgerRepository,
		private readonly transactions: TransactionRepository,
	) {}

	/** Al eliminar el pago también se elimina su egreso. */
	execute(payment: SupplierPayment) {
		if (payment.transactionId) {
			this.transactions.deleteTransaction(payment.transactionId);
		}
		this.ledger.deletePayment(payment.id);
	}
}

export class DeleteSupplierUseCase {
	constructor(
		private readonly suppliers: SupplierRepository,
		private readonly ledger: SupplierLedgerRepository,
	) {}

	/** Los egresos ya pagados se conservan para no alterar Bancos. */
	execute(supplierId: string) {
		this.ledger
			.getPurchases()
			.filter((item) => item.supplierId === supplierId)
			.forEach((item) => this.ledger.deletePurchase(item.id));
		this.ledger
			.getPayments()
			.filter((item) => item.supplierId === supplierId)
			.forEach((item) => this.ledger.deletePayment(item.id));
		this.suppliers.deleteSupplier(supplierId);
	}
}
