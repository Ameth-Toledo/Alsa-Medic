import { httpClient } from "../../../core/http/di/http-client";
import { HttpInventoryRepository } from "../data/repositories/http-inventory-repository";
import type { InventoryRepository } from "../domain/repositories/inventory-repository";

export const inventoryRepository: InventoryRepository = new HttpInventoryRepository(httpClient);
