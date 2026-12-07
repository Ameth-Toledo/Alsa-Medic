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
	async execute(id: string): Promise<SupplierDetail | undefined> {
		const supplier = await this.suppliers.getSupplier(id);
		if (!supplier) return undefined;

		const [{ purchases, payments }, products] = await Promise.all([
			this.ledger.getLedger(supplier.id),
			this.inventory.getProducts(),
		]);

		return {
			supplier,
			purchases,
			payments,
			movements: getSupplierMovements(purchases, payments),
			balance: getSupplierBalance(supplier.id, purchases, payments),
			products,
		};
	}
}
