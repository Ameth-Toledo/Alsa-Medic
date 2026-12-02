import { canDeletePurchase } from "../can-delete-purchase";
import type { Purchase } from "../models/purchase";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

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
