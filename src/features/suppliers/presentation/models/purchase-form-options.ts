import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { PurchaseForm } from "../../domain/models/purchase-form";

/** Lo que necesita el formulario de compra, sin importar quién lo pinte. */
export interface PurchaseFormOptions {
	products: InventoryProduct[];
	onClose: () => void;
	/** Debe lanzar si no se pudo registrar; el formulario muestra el motivo y se queda abierto. */
	onSave: (form: PurchaseForm) => Promise<void>;
}
