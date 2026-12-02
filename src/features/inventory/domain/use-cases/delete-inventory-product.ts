import type { InventoryRepository } from "../repositories/inventory-repository";

export class DeleteInventoryProductUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	execute(productId: string) {
		this.repository.deleteMovementsForProduct(productId);
		this.repository.deleteProduct(productId);
	}
}
