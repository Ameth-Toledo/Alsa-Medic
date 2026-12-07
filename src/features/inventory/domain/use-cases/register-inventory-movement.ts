import { parseAmount } from "../../../../core/lib/text";
import type { InventoryMovementForm } from "../models/inventory-movement-form";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryRepository } from "../repositories/inventory-repository";

export class RegisterInventoryMovementUseCase {
	constructor(private readonly repository: InventoryRepository) {}

	/** Adelanta el aviso de salida mayor a la existencia; la API lo vuelve a comprobar con la existencia real. */
	async execute(product: InventoryProduct, form: InventoryMovementForm): Promise<InventoryProduct> {
		const quantity = parseAmount(form.quantity);

		if (form.type === "Salida" && product.stock - quantity < 0) {
			throw new Error("La salida supera la existencia disponible.");
		}

		return this.repository.registerMovement(product.id, {
			type: form.type,
			quantity,
			date: form.date,
			note: form.note.trim() || undefined,
		});
	}
}
