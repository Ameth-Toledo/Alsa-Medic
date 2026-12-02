import { roundMoney } from "../../../../core/lib/round-money";
import type { ReportInventoryMovementInput } from "../models/report-inventory-movement-input";
import type { ReportInventoryProductInput } from "../models/report-inventory-product-input";

export function getProjectExpenses(
	products: ReportInventoryProductInput[],
	movements: ReportInventoryMovementInput[],
) {
	const productsById = new Map(products.map((product) => [product.id, product]));
	const expenses = new Map<string, number>();

	for (const movement of movements) {
		if (movement.type !== "Salida") continue;

		const product = productsById.get(movement.productId);
		if (!product?.projectId) continue;

		expenses.set(
			product.projectId,
			(expenses.get(product.projectId) ?? 0) +
				product.cost * movement.quantity,
		);
	}

	return Object.fromEntries(
		[...expenses.entries()].map(([projectId, amount]) => [
			projectId,
			roundMoney(amount),
		]),
	);
}
