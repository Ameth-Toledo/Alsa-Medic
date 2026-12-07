import type { Purchase } from "./purchase";
import type { SupplierPayment } from "./supplier-payment";

/** Compras y pagos de un proveedor. */
export interface SupplierLedger {
	purchases: Purchase[];
	payments: SupplierPayment[];
}
