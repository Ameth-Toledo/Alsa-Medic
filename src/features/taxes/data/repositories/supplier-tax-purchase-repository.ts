import type { Purchase } from "../../../suppliers/domain/models/purchase";
import type { SupplierRepository } from "../../../suppliers/domain/repositories/supplier-repository";
import type { SupplierLedgerRepository } from "../../../suppliers/domain/repositories/supplier-ledger-repository";
import { getTaxPurchaseTotal } from "../../domain/get-tax-purchase-total";
import type { TaxPurchase } from "../../domain/models/tax-purchase";
import type { TaxPurchaseRepository } from "../../domain/repositories/tax-purchase-repository";

function toTaxPurchase(
	purchase: Purchase,
	supplierName: string,
): TaxPurchase {
	const ivaWithheld = purchase.ivaWithheld ?? 0;
	const isrWithheld = purchase.isrWithheld ?? 0;

	return {
		id: purchase.id,
		date: purchase.date,
		supplierName,
		concept: purchase.concept,
		subtotal: purchase.subtotal,
		shipping: purchase.shipping,
		iva: purchase.tax,
		ivaWithheld,
		isrWithheld,
		total: getTaxPurchaseTotal({
			subtotal: purchase.subtotal,
			shipping: purchase.shipping,
			iva: purchase.tax,
			ivaWithheld,
			isrWithheld,
		}),
	};
}

export class SupplierTaxPurchaseRepository implements TaxPurchaseRepository {
	constructor(
		private readonly suppliers: SupplierRepository,
		private readonly ledger: SupplierLedgerRepository,
	) {}

	getTaxPurchases() {
		const names = new Map(
			this.suppliers.getSuppliers().map((supplier) => [
				supplier.id,
				supplier.name,
			]),
		);

		return this.ledger
			.getPurchases()
			.map((purchase) =>
				toTaxPurchase(
					purchase,
					names.get(purchase.supplierId) ?? "Proveedor no encontrado",
				),
			);
	}
}
