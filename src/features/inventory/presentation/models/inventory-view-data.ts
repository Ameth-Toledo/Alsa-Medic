import type { InventoryOverview } from "../../domain/models/inventory-overview";
import type { InventoryProjectOption } from "./inventory-project-option";

export interface InventoryViewData extends InventoryOverview {
	projects: InventoryProjectOption[];
}
