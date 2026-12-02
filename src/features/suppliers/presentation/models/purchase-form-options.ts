import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { PurchaseForm } from "../../domain/models/purchase-form";

/** Lo que necesita el formulario de compra, sin importar quién lo pinte. */
export interface PurchaseFormOptions {
	products: InventoryProduct[];
	onClose: () => void;
	onSave: (form: PurchaseForm) => void;
}
