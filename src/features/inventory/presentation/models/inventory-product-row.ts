import type { InventoryProductFigures } from "../../domain/models/inventory-product-figures";
import type { InventoryProduct } from "../../domain/models/inventory-product";

export interface InventoryProductRow extends InventoryProductFigures {
	product: InventoryProduct;
	projectName?: string;
	isLowStock: boolean;
	isCostMissing: boolean;
}
