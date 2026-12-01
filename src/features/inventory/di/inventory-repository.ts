import { localStorageInventoryRepository } from "../data/repositories/local-storage-inventory-repository";
import type { InventoryRepository } from "../domain/repositories/inventory-repository";

export const inventoryRepository: InventoryRepository =
	localStorageInventoryRepository;
