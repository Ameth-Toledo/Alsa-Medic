import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import type { PaymentForm } from "../models/payment-form";
import type { PurchaseForm } from "../models/purchase-form";
import type { Supplier } from "../models/supplier";
import type { InventoryRepository } from "../repositories/inventory-repository";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import { getPurchaseFormTotals } from "../get-purchase-form-totals";
import { getSupplierBalance } from "../get-supplier-balance";
import { validatePayment } from "../validate-payment";
import type { RegisterPaymentUseCase } from "./register-payment";

export class RegisterPurchaseUseCase {
	constructor(
		private readonly ledger: SupplierLedgerRepository,
		private readonly inventory: InventoryRepository,
		private readonly registerPayment: RegisterPaymentUseCase,
	) {}

	/**
	 * Recibe un formulario ya validado. Solo el dinero pagado genera egreso,
	 * para no contar dos veces una compra a crédito. Todo se guarda o nada:
	 * el pago se valida antes de escribir y, si algo falla, se revierte.
	 */
	execute(supplier: Supplier, form: PurchaseForm) {
		const { subtotal, shipping, tax, total } = getPurchaseFormTotals(form);
		const purchaseId = `com-${Date.now()}`;
		const payment: PaymentForm = {
			date: form.date,
			amount: String(total),
			method: form.method,
			reference: form.reference,
		};

		if (form.payNow) {
			const { balance } = getSupplierBalance(
				supplier.id,
				this.ledger.getPurchases(),
				this.ledger.getPayments(),
			);
			const projected = roundMoney(balance + total);
			if (Object.keys(validatePayment(payment, projected)).length > 0) {
				throw new Error(
					"No se puede pagar en este momento: el total supera el saldo que quedaría.",
				);
			}
		}

		try {
			this.ledger.savePurchase({
				id: purchaseId,
				supplierId: supplier.id,
				date: form.date,
				concept: form.items
					.map((item) => `${item.concept.trim()} (${item.quantity.trim()})`)
					.join(", "),
				subtotal,
				shipping,
				tax,
			});

			form.items
				.filter((item) => item.productId)
				.forEach((item) => {
					this.inventory.saveEntry({
						id: `ent-${purchaseId}-${item.key}`,
						purchaseId,
						productId: item.productId,
						date: form.date,
						quantity: parseAmount(item.quantity),
						detail: `Compra a ${supplier.name}`,
					});
				});

			if (form.payNow) this.registerPayment.execute(supplier, payment);
		} catch (error) {
			this.inventory.deleteEntriesByPurchase(purchaseId);
			this.ledger.deletePurchase(purchaseId);
			throw error;
		}
	}
}
