import { parseAmount } from "../../../../core/lib/text";
import { buildInventoryMovement } from "../build-inventory-movement";
import type { InventoryMovementForm } from "../models/inventory-movement-form";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryRepository } from "../repositories/inventory-repository";

export class RegisterInventoryMovementUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	execute(
		product: InventoryProduct,
		form: InventoryMovementForm,
	): InventoryProduct {
		const quantity = parseAmount(form.quantity);
		const stock =
			form.type === "Entrada"
				? product.stock + quantity
				: product.stock - quantity;

		if (stock < 0) {
			throw new Error("La salida supera la existencia disponible.");
		}

		const updated: InventoryProduct = { ...product, stock };
		const movement = buildInventoryMovement(this.repository.getMovements(), {
			productId: product.id,
			date: form.date,
			type: form.type,
			quantity,
			note: form.note.trim() || undefined,
		});

		this.repository.saveProduct(updated);
		this.repository.saveMovement(movement);

		return updated;
	}
}
