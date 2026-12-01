import { getInventorySummary } from "../get-inventory-summary";
import type { InventoryOverview } from "../models/inventory-overview";
import type { InventoryRepository } from "../repositories/inventory-repository";

export class GetInventoryOverviewUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	execute(): InventoryOverview {
		const products = [...this.repository.getProducts()].sort(
			(a, b) => a.number - b.number,
		);
		const movements = [...this.repository.getMovements()].sort(
			(a, b) => b.date.localeCompare(a.date) || b.number - a.number,
		);

		return { products, movements, summary: getInventorySummary(products) };
	}
}
