import type { InventoryMovementType } from "./inventory-movement-type";

export interface InventoryMovementForm {
	type: InventoryMovementType;
	quantity: string;
	date: string;
	note: string;
}
