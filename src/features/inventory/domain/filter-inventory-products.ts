import { normalizeText } from "../../../core/lib/text";
import type { InventoryProduct } from "./models/inventory-product";

export function filterInventoryProducts(
	products: InventoryProduct[],
	query: string,
	projectNames: Record<string, string | undefined>,
) {
	const term = normalizeText(query);

	if (!term) return products;

	return products.filter((product) => {
		const projectName = product.projectId
			? projectNames[product.projectId]
			: undefined;

		return [product.name, product.sku, projectName].some((value) =>
			normalizeText(value ?? "").includes(term),
		);
	});
}
