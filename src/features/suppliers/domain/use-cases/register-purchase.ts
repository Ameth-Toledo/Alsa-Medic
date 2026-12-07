import { parseAmount } from "../../../../core/lib/text";
import type { PurchaseForm } from "../models/purchase-form";
import type { PurchaseInput } from "../models/purchase-input";
import type { Supplier } from "../models/supplier";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

export function buildPurchaseInput(supplier: Supplier, form: PurchaseForm): PurchaseInput {
	return {
		supplierId: supplier.id,
		date: form.date,
		items: form.items.map((item) => ({
			productId: item.productId || undefined,
			concept: item.concept.trim(),
			quantity: parseAmount(item.quantity),
			unitCost: parseAmount(item.unitCost) || 0,
		})),
		shipping: parseAmount(form.shipping) || 0,
		includesTax: form.includesTax,
		payNow: form.payNow,
		method: form.method,
		reference: form.reference.trim() || undefined,
	};
}

export class RegisterPurchaseUseCase {
	constructor(private readonly ledger: SupplierLedgerRepository) {}

	/**
	 * Recibe un formulario ya validado. La API guarda la compra, las entradas de inventario y,
	 * si se paga al momento, el pago con su egreso, todo en una sola operación.
	 */
	execute(supplier: Supplier, form: PurchaseForm): Promise<void> {
		return this.ledger.createPurchase(buildPurchaseInput(supplier, form));
	}
}
