import type { Purchase } from "../models/purchase";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

export class DeletePurchaseUseCase {
	constructor(private readonly ledger: SupplierLedgerRepository) {}

	execute(purchase: Purchase): Promise<void> {
		return this.ledger.deletePurchase(purchase.id);
	}
}
