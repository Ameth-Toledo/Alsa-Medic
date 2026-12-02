import type { InventoryMovementType } from "./inventory-movement-type";

export interface BuildInventoryMovementInput {
	productId: string;
	date: string;
	type: InventoryMovementType;
	quantity: number;
	note?: string;
	saleFolio?: string;
}
