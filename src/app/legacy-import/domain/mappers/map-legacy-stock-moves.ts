import type { InventoryMovement } from "../../../../features/inventory/domain/models/inventory-movement";
import type { InventoryProduct } from "../../../../features/inventory/domain/models/inventory-product";
import { cleanText } from "../clean-text";
import type { LegacyStockMove } from "../models/legacy-stock-move";
import type { MigrationLookups } from "../models/migration-lookups";
import type { MigrationWarnings } from "../models/migration-warnings";

/** Conserva el orden del respaldo; la existencia de cada producto ya viene calculada. */
export function mapLegacyStockMoves(
	moves: LegacyStockMove[],
	products: InventoryProduct[],
	lookups: MigrationLookups,
	warnings: MigrationWarnings,
): InventoryMovement[] {
	const known = new Set(products.map((product) => product.id));
	const kept = moves.filter((move) => {
		if (known.has(move.productId)) return true;
		warnings.add(`Un movimiento de inventario apunta a un producto que no existe (${move.productId}); se omitió.`);
		return false;
	});

	const movements = kept.map((move, index): InventoryMovement => ({
		id: move.id,
		number: index + 1,
		productId: move.productId,
		date: move.date,
		type: move.type.toLowerCase() === "entrada" ? "Entrada" : "Salida",
		quantity: move.qty,
		note: cleanText(move.note),
		saleFolio: move.ref ? lookups.saleFolioById.get(move.ref) : undefined,
	}));

	const net = new Map<string, number>();
	movements.forEach((movement) => {
		const sign = movement.type === "Entrada" ? 1 : -1;
		net.set(movement.productId, (net.get(movement.productId) ?? 0) + sign * movement.quantity);
	});
	products.forEach((product) => {
		const computed = net.get(product.id) ?? 0;
		if (Math.abs(computed - product.stock) > 0.001) {
			warnings.add(`${product.name}: la existencia guardada (${product.stock}) no coincide con sus movimientos (${computed}).`);
		}
	});

	return movements;
}
