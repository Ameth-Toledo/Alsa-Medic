import type { InventoryProduct } from "../../../../features/inventory/domain/models/inventory-product";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacyProduct } from "../models/legacy-product";

export function mapLegacyProducts(products: LegacyProduct[]): InventoryProduct[] {
	return products.map((product, index) => ({
		id: product.id,
		number: getFolioNumber(product.folio, index + 1),
		name: product.name.trim(),
		sku: cleanText(product.sku),
		unit: cleanText(product.unit) ?? "pza",
		stock: product.stock ?? 0,
		minimumStock: product.min ?? 0,
		cost: product.cost ?? 0,
		price: product.price ?? 0,
		projectId: cleanText(product.projectId),
		createdAt: product.createdAt ?? new Date().toISOString(),
	}));
}
