import { getInventorySummary } from "../get-inventory-summary";
import type { InventoryOverview } from "../models/inventory-overview";
import type { InventoryRepository } from "../repositories/inventory-repository";

export class GetInventoryOverviewUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	async execute(): Promise<InventoryOverview> {
		const [loadedProducts, loadedMovements] = await Promise.all([
			this.repository.getProducts(),
			this.repository.getMovements(),
		]);
		const products = [...loadedProducts].sort((a, b) => a.number - b.number);
		const movements = [...loadedMovements].sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

		return { products, movements, summary: getInventorySummary(products) };
	}
}
