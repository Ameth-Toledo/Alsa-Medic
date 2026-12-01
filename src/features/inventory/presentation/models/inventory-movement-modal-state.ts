import type { InventoryMovementType } from "../../domain/models/inventory-movement-type";
import type { InventoryProduct } from "../../domain/models/inventory-product";

export interface InventoryMovementModalState {
	product: InventoryProduct;
	type: InventoryMovementType;
}
