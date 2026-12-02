import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../repositories/supplier-repository";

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
