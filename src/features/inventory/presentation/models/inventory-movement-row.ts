import type { InventoryMovement } from "../../domain/models/inventory-movement";

export interface InventoryMovementRow {
	movement: InventoryMovement;
	productName: string;
	dateLabel: string;
	quantityLabel: string;
	detail: string;
	saleHref?: string;
}
