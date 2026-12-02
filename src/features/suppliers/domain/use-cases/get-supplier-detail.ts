import { getSupplierBalance } from "../get-supplier-balance";
import { getSupplierMovements } from "../get-supplier-movements";
import type { SupplierDetail } from "../models/supplier-detail";
import type { InventoryRepository } from "../repositories/inventory-repository";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../repositories/supplier-repository";

export class GetSupplierDetailUseCase {
	constructor(
		private readonly suppliers: SupplierRepository,
		private readonly ledger: SupplierLedgerRepository,
		private readonly inventory: InventoryRepository,
	) {}

	/** `undefined` si el proveedor no existe. */
	execute(id: string): SupplierDetail | undefined {
		const supplier = this.suppliers.getSuppliers().find((item) => item.id === id);
		if (!supplier) return undefined;

		const purchases = this.ledger.getPurchases().filter((item) => item.supplierId === id);
		const payments = this.ledger.getPayments().filter((item) => item.supplierId === id);

		return {
			supplier,
			purchases,
			payments,
			movements: getSupplierMovements(purchases, payments),
			balance: getSupplierBalance(id, purchases, payments),
			products: this.inventory.getProducts(),
		};
	}
}
