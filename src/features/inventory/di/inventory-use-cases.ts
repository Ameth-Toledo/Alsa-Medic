import { DeleteInventoryProductUseCase } from "../domain/use-cases/delete-inventory-product";
import { GetInventoryOverviewUseCase } from "../domain/use-cases/get-inventory-overview";
import { RegisterInventoryMovementUseCase } from "../domain/use-cases/register-inventory-movement";
import { SaveInventoryProductUseCase } from "../domain/use-cases/save-inventory-product";
import { inventoryRepository } from "./inventory-repository";

export const getInventoryOverviewUseCase = new GetInventoryOverviewUseCase(
	inventoryRepository,
);
export const saveInventoryProductUseCase = new SaveInventoryProductUseCase(
	inventoryRepository,
);
export const deleteInventoryProductUseCase = new DeleteInventoryProductUseCase(
	inventoryRepository,
);
export const registerInventoryMovementUseCase =
	new RegisterInventoryMovementUseCase(inventoryRepository);
