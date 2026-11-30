import type { InventoryProduct } from "./inventory-product";
import type { Purchase } from "./purchase";
import type { SupplierPayment } from "./supplier-payment";

export interface SupplierLedger {
	purchases: Purchase[];
	payments: SupplierPayment[];
	products: InventoryProduct[];
}
