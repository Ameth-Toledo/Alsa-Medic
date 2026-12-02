import type { InventoryValueRepository } from "../repositories/inventory-value-repository";

export class GetInventoryCostUseCase {
	constructor(private readonly repository: InventoryValueRepository) {}

	execute() {
		return this.repository.getInventoryCost();
	}
}
