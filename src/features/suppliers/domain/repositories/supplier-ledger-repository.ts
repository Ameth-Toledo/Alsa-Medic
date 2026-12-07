import type { PaymentInput } from "../models/payment-input";
import type { PurchaseInput } from "../models/purchase-input";
import type { SupplierLedger } from "../models/supplier-ledger";

/** Compras y pagos de los proveedores. Los egresos y las entradas de inventario los genera la API. */
export interface SupplierLedgerRepository {
	getLedger(supplierId: string): Promise<SupplierLedger>;
	createPurchase(input: PurchaseInput): Promise<void>;
	/** La API la rechaza si lo pagado quedaría por encima de lo comprado. */
	deletePurchase(id: string): Promise<void>;
	registerPayment(supplierId: string, input: PaymentInput): Promise<void>;
	/** También elimina el egreso que generó el pago. */
	deletePayment(id: string): Promise<void>;
}
