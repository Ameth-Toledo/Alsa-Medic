import { staticInventoryValueRepository } from "../data/repositories/static-inventory-value-repository";
import type { InventoryValueRepository } from "../domain/repositories/inventory-value-repository";

export const inventoryValueRepository: InventoryValueRepository =
	staticInventoryValueRepository;
