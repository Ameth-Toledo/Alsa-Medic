import { toIsoDate } from "../../../../core/lib/format-date";
import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryProductForm } from "../models/inventory-product-form";
import type { InventoryProductInput } from "../models/inventory-product-input";
import type { InventoryRepository } from "../repositories/inventory-repository";

export function buildInventoryProductInput(form: InventoryProductForm): InventoryProductInput {
	return {
		name: form.name.trim(),
		sku: form.sku.trim().toUpperCase() || undefined,
		unit: form.unit.trim() || "pza",
		stock: parseAmount(form.stock),
		minimumStock: parseAmount(form.minimumStock),
		cost: roundMoney(parseAmount(form.cost)),
		price: roundMoney(parseAmount(form.price)),
		projectId: form.projectId.trim() || undefined,
	};
}

export class SaveInventoryProductUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	/** Si la existencia cambia, la API deja el movimiento (existencia inicial o ajuste) en el historial. */
	execute(form: InventoryProductForm, current?: InventoryProduct, today = new Date()): Promise<InventoryProduct> {
		const input = buildInventoryProductInput(form);
		const movementDate = toIsoDate(today);

		return current
			? this.repository.updateProduct(current.id, input, movementDate)
			: this.repository.createProduct(input, movementDate);
	}
}
