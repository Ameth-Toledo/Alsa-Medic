import { toIsoDate } from "../../../../core/lib/format-date";
import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import { buildInventoryMovement } from "../build-inventory-movement";
import type { InventoryMovementType } from "../models/inventory-movement-type";
import type { InventoryProductForm } from "../models/inventory-product-form";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryRepository } from "../repositories/inventory-repository";

export class SaveInventoryProductUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	execute(
		form: InventoryProductForm,
		current?: InventoryProduct,
	): InventoryProduct {
		const products = this.repository.getProducts();
		const number =
			current?.number ??
			Math.max(0, ...products.map((product) => product.number)) + 1;
		const stock = parseAmount(form.stock);
		const product: InventoryProduct = {
			id: current?.id ?? `prd-${number}`,
			number,
			name: form.name.trim(),
			sku: form.sku.trim().toUpperCase() || undefined,
			unit: form.unit.trim() || "pza",
			stock,
			minimumStock: parseAmount(form.minimumStock),
			cost: roundMoney(parseAmount(form.cost)),
			price: roundMoney(parseAmount(form.price)),
			projectId: form.projectId.trim() || undefined,
			createdAt: current?.createdAt ?? toIsoDate(new Date()),
		};

		this.repository.saveProduct(product);
		this.saveStockMovement(product, current);

		return product;
	}

	private saveStockMovement(
		product: InventoryProduct,
		current?: InventoryProduct,
	) {
		const previousStock = current?.stock ?? 0;
		const difference = product.stock - previousStock;

		if (difference === 0) return;

		const type: InventoryMovementType = difference > 0 ? "Entrada" : "Salida";
		const movements = this.repository.getMovements();

		this.repository.saveMovement(
			buildInventoryMovement(movements, {
				productId: product.id,
				date: current ? toIsoDate(new Date()) : product.createdAt,
				type,
				quantity: Math.abs(difference),
				note: current ? "Ajuste de existencia" : "Existencia inicial",
			}),
		);
	}
}
