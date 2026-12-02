import type { InventoryMovementType } from "../../domain/models/inventory-movement-type";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryProductRow } from "./inventory-product-row";

export interface InventoryProductsTableProps {
	rows: InventoryProductRow[];
	onMovement: (product: InventoryProduct, type: InventoryMovementType) => void;
	onEdit: (product: InventoryProduct) => void;
	onDelete: (product: InventoryProduct) => void;
}
