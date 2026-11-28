import { inventoryValueRepository } from "../../di/inventory-value-repository";

export function getInventoryCost() {
	return inventoryValueRepository.getInventoryCost();
}
