import type { InventoryMovementForm } from "../../domain/models/inventory-movement-form";
import type { InventoryMovementType } from "../../domain/models/inventory-movement-type";
import type { InventoryProduct } from "../../domain/models/inventory-product";

export interface InventoryMovementFormOptions {
	open: boolean;
	product?: InventoryProduct;
	initialType: InventoryMovementType;
	onClose: () => void;
	onSave: (form: InventoryMovementForm) => void;
}
