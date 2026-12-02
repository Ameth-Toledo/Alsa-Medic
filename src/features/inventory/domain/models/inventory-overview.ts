import type { InventoryMovement } from "./inventory-movement";
import type { InventoryProduct } from "./inventory-product";
import type { InventorySummary } from "./inventory-summary";

export interface InventoryOverview {
	products: InventoryProduct[];
	movements: InventoryMovement[];
	summary: InventorySummary;
}
