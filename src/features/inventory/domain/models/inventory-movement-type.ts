export const inventoryMovementTypes = ["Entrada", "Salida"] as const;

export type InventoryMovementType = (typeof inventoryMovementTypes)[number];
