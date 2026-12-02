import type { InventoryProductForm } from "../../domain/models/inventory-product-form";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryProjectOption } from "./inventory-project-option";

export interface InventoryProductFormOptions {
	open: boolean;
	product?: InventoryProduct;
	products: InventoryProduct[];
	projects: InventoryProjectOption[];
	onClose: () => void;
	onSave: (form: InventoryProductForm, current?: InventoryProduct) => void;
}
