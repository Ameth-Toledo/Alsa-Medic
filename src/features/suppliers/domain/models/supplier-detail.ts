import type { InventoryProduct } from "./inventory-product";
import type { Purchase } from "./purchase";
import type { Supplier } from "./supplier";
import type { SupplierBalance } from "./supplier-balance";
import type { SupplierMovement } from "./supplier-movement";
import type { SupplierPayment } from "./supplier-payment";

export interface SupplierDetail {
	supplier: Supplier;
	purchases: Purchase[];
	payments: SupplierPayment[];
	/** Compras y pagos juntos, del más reciente al más antiguo. */
	movements: SupplierMovement[];
	balance: SupplierBalance;
	/** Artículos de inventario que se pueden comprar. */
	products: InventoryProduct[];
}
