import type { InventoryMovementType } from "./inventory-movement-type";

export interface InventoryMovementInput {
	type: InventoryMovementType;
	quantity: number;
	date: string;
	note?: string;
}
