import type { InventoryMovementForm } from "./inventory-movement-form";

export type InventoryMovementFormErrors = Partial<
	Record<keyof InventoryMovementForm, string>
>;
