import { normalizeText } from "../../../core/lib/text";
import type { InventoryMovement } from "./models/inventory-movement";

export function filterInventoryMovements(
	movements: InventoryMovement[],
	query: string,
	productNames: Record<string, string | undefined>,
) {
	const term = normalizeText(query);

	if (!term) return movements;

	return movements.filter((movement) => {
		const productName = productNames[movement.productId];
		const detail = movement.saleFolio
			? `Venta ${movement.saleFolio}`
			: movement.note;

		return [productName, detail, movement.saleFolio, movement.type].some(
			(value) => normalizeText(value ?? "").includes(term),
		);
	});
}
