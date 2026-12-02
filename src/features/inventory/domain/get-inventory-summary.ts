import { roundMoney } from "../../../core/lib/round-money";
import { getInventoryProductFigures } from "./get-inventory-product-figures";
import type { InventoryProduct } from "./models/inventory-product";
import type { InventorySummary } from "./models/inventory-summary";

export function getInventorySummary(
	products: InventoryProduct[],
): InventorySummary {
	const figures = products.map(getInventoryProductFigures);

	return {
		count: products.length,
		potentialSale: roundMoney(
			figures.reduce((sum, item) => sum + item.potentialSale, 0),
		),
		expectedProfit: roundMoney(
			figures.reduce((sum, item) => sum + item.expectedProfit, 0),
		),
		investment: roundMoney(
			products.reduce((sum, product) => sum + product.cost * product.stock, 0),
		),
		lowStock: products.filter(
			(product) => product.stock <= product.minimumStock,
		).length,
	};
}
