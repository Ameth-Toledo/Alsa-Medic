import type { InventoryValueRepository } from "../../domain/repositories/inventory-value-repository";

/** Valor de ejemplo (el mismo del Dashboard) hasta que exista Inventario. */
export const staticInventoryValueRepository: InventoryValueRepository = {
	getInventoryCost: () => 22344.16,
};
