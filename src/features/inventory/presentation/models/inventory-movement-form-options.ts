import type { InventoryMovementForm } from "../../domain/models/inventory-movement-form";
import type { InventoryMovementType } from "../../domain/models/inventory-movement-type";
import type { InventoryProduct } from "../../domain/models/inventory-product";

export interface InventoryMovementFormOptions {
	open: boolean;
	product?: InventoryProduct;
	initialType: InventoryMovementType;
	onClose: () => void;
	/** Debe lanzar si no se pudo registrar; el formulario muestra el mensaje y se queda abierto. */
	onSave: (form: InventoryMovementForm) => Promise<void>;
}
