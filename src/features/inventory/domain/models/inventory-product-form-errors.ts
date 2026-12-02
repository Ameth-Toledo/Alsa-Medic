import type { InventoryProductForm } from "./inventory-product-form";

export type InventoryProductFormErrors = Partial<
	Record<keyof InventoryProductForm, string>
>;
