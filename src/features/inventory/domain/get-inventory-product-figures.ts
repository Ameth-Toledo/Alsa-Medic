import { roundMoney } from "../../../core/lib/round-money";
import type { InventoryProductFigures } from "./models/inventory-product-figures";
import type { InventoryProduct } from "./models/inventory-product";

export function getInventoryProductFigures(
	product: InventoryProduct,
): InventoryProductFigures {
	return {
		potentialSale: roundMoney(product.price * product.stock),
		expectedProfit: roundMoney((product.price - product.cost) * product.stock),
	};
}
