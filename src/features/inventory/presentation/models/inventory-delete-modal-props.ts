import type { InventoryProduct } from "../../domain/models/inventory-product";

export interface InventoryDeleteModalProps {
	product: InventoryProduct;
	onClose: () => void;
	/** Debe lanzar si no se pudo eliminar; el diálogo muestra el motivo y se queda abierto. */
	onConfirm: () => Promise<void>;
}
