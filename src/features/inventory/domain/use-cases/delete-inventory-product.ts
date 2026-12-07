import type { InventoryRepository } from "../repositories/inventory-repository";

export class DeleteInventoryProductUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	execute(productId: string): Promise<void> {
		return this.repository.deleteProduct(productId);
	}
}
