import { roundMoney } from "../../../../core/lib/round-money";
import type { ReportInventoryProductInput } from "../models/report-inventory-product-input";

export function getInventoryValue(products: ReportInventoryProductInput[]) {
	return roundMoney(
		products.reduce((sum, product) => sum + product.cost * product.stock, 0),
	);
}
