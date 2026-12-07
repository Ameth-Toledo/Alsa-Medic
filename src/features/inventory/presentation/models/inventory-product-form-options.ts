import type { InventoryProductForm } from "../../domain/models/inventory-product-form";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryProjectOption } from "./inventory-project-option";

export interface InventoryProductFormOptions {
	open: boolean;
	product?: InventoryProduct;
	products: InventoryProduct[];
	projects: InventoryProjectOption[];
	onClose: () => void;
	/** Debe lanzar si no se pudo guardar; el formulario muestra el mensaje y se queda abierto. */
	onSave: (form: InventoryProductForm, current?: InventoryProduct) => Promise<void>;
}
