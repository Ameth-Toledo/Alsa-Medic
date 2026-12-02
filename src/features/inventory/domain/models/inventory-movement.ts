import type { InventoryMovementType } from "./inventory-movement-type";

export interface InventoryMovement {
	id: string;
	number: number;
	productId: string;
	date: string;
	type: InventoryMovementType;
	quantity: number;
	note?: string;
	saleFolio?: string;
}
