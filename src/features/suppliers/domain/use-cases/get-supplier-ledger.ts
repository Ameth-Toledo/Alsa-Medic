import type { SupplierLedger } from "../models/supplier-ledger";
import type { InventoryRepository } from "../repositories/inventory-repository";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

/** Compras, pagos y artículos que se pueden comprar. */
export class GetSupplierLedgerUseCase {
	constructor(
		private readonly ledger: SupplierLedgerRepository,
		private readonly inventory: InventoryRepository,
	) {}

	execute(): SupplierLedger {
		return {
			purchases: this.ledger.getPurchases(),
			payments: this.ledger.getPayments(),
			products: this.inventory.getProducts(),
		};
	}
}
