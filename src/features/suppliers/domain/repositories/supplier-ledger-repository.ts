import type { Purchase } from "../models/purchase";
import type { SupplierPayment } from "../models/supplier-payment";

/** Compras y pagos de los proveedores. */
export interface SupplierLedgerRepository {
	getPurchases(): Purchase[];
	getPayments(): SupplierPayment[];
	savePurchase(purchase: Purchase): void;
	savePayment(payment: SupplierPayment): void;
	deletePurchase(id: string): void;
	deletePayment(id: string): void;
}
