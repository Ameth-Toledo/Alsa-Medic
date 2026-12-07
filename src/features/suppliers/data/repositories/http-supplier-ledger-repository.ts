import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { PaymentInput } from "../../domain/models/payment-input";
import type { Purchase } from "../../domain/models/purchase";
import type { PurchaseInput } from "../../domain/models/purchase-input";
import type { SupplierLedger } from "../../domain/models/supplier-ledger";
import type { SupplierPayment } from "../../domain/models/supplier-payment";
import type { SupplierLedgerRepository } from "../../domain/repositories/supplier-ledger-repository";
import type { PurchaseApi, SupplierLedgerApi, SupplierPaymentApi } from "../models/supplier-api";

const enc = encodeURIComponent;

function toPurchase(api: PurchaseApi): Purchase {
	return {
		id: api.id,
		supplierId: api.supplier_id,
		date: api.date,
		concept: api.concept,
		subtotal: api.subtotal,
		shipping: api.shipping,
		tax: api.tax,
	};
}

function toPayment(api: SupplierPaymentApi): SupplierPayment {
	return {
		id: api.id,
		supplierId: api.supplier_id,
		date: api.date,
		amount: api.amount,
		method: api.method,
		reference: api.reference ?? undefined,
		transactionId: api.transaction_id ?? undefined,
	};
}

export class HttpSupplierLedgerRepository implements SupplierLedgerRepository {
	constructor(private readonly http: HttpClient) {}

	async getLedger(supplierId: string): Promise<SupplierLedger> {
		const response = await this.http.get<SupplierLedgerApi>(`/api/v1/suppliers/${enc(supplierId)}/ledger`);
		const ledger = unwrap(response, "No se pudo cargar el libro del proveedor.");

		return { purchases: ledger.purchases.map(toPurchase), payments: ledger.payments.map(toPayment) };
	}

	async createPurchase(input: PurchaseInput): Promise<void> {
		const response = await this.http.post("/api/v1/purchases", {
			supplier_id: input.supplierId,
			date: input.date,
			items: input.items.map((item) => ({
				product_id: item.productId ?? null,
				concept: item.concept,
				quantity: item.quantity,
				unit_cost: item.unitCost,
			})),
			shipping: input.shipping,
			includes_tax: input.includesTax,
			pay_now: input.payNow,
			method: input.method,
			reference: input.reference ?? null,
		});
		unwrap(response, "No se pudo registrar la compra.");
	}

	async deletePurchase(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(`/api/v1/purchases/${enc(id)}`), "No se pudo eliminar la compra.");
	}

	async registerPayment(supplierId: string, input: PaymentInput): Promise<void> {
		const response = await this.http.post(`/api/v1/suppliers/${enc(supplierId)}/payments`, {
			amount: input.amount,
			date: input.date,
			method: input.method,
			reference: input.reference ?? null,
		});
		unwrap(response, "No se pudo registrar el pago.");
	}

	async deletePayment(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(`/api/v1/supplier-payments/${enc(id)}`), "No se pudo eliminar el pago.");
	}
}
