import type { InventoryProduct } from "../../domain/models/inventory-product";

export interface InventoryDeleteModalProps {
	product: InventoryProduct;
	onClose: () => void;
	onConfirm: () => void;
}
