import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { PurchaseForm } from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";

export interface PurchaseModalProps {
	supplier: Supplier;
	products: InventoryProduct[];
	onClose: () => void;
	onSave: (form: PurchaseForm) => void;
}
