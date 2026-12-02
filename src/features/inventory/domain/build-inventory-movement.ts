import type { BuildInventoryMovementInput } from "./models/build-inventory-movement-input";
import type { InventoryMovement } from "./models/inventory-movement";

export function buildInventoryMovement(
	movements: InventoryMovement[],
	input: BuildInventoryMovementInput,
): InventoryMovement {
	const number = Math.max(0, ...movements.map((item) => item.number)) + 1;

	return {
		id: `mov-${number}`,
		number,
		productId: input.productId,
		date: input.date,
		type: input.type,
		quantity: input.quantity,
		note: input.note,
		saleFolio: input.saleFolio,
	};
}
