import type { LegacyBackup } from "../models/legacy-backup";
import { buildInsert } from "./build-insert";
import { sqlBoolean, sqlDate, sqlDecimal, sqlInteger, sqlText } from "./sql-value";

/** Compras a proveedores y el detalle de artículos de cada una. */
export function buildPurchasesSql(backup: LegacyBackup): string[] {
	return [
		...buildInsert(
			"proveedor_movimientos",
			[
				"id", "proveedor_id", "proyecto_id", "tipo", "fecha", "concepto", "nota", "a_credito", "subtotal", "envio",
				"tasa_iva", "iva", "tasa_ret_iva", "ret_iva", "tasa_ret_isr", "ret_isr",
			],
			backup.supMoves.map((move) => [
				sqlText(move.id), sqlText(move.supplierId), sqlText(move.projectId), sqlText(move.type), sqlDate(move.date),
				sqlText(move.concept), sqlText(move.note), sqlBoolean(Boolean(move.credit)),
				sqlDecimal(move.subtotal ?? 0, 4), sqlDecimal(move.shipping ?? 0, 4),
				sqlDecimal(move.ivaRate ?? 0, 4), sqlDecimal(move.iva ?? 0, 4),
				sqlDecimal(move.retIvaRate ?? 0, 4), sqlDecimal(move.retIva ?? 0, 4),
				sqlDecimal(move.retIsrRate ?? 0, 4), sqlDecimal(move.retIsr ?? 0, 4),
			]),
		),
		...buildInsert(
			"compra_partidas",
			["compra_id", "renglon", "producto_id", "descripcion", "cantidad", "costo"],
			backup.supMoves.flatMap((move) =>
				(move.items ?? []).map((item, index) => [
					sqlText(move.id), sqlInteger(index + 1), sqlText(item.productId), sqlText(item.desc),
					sqlDecimal(item.qty, 2), sqlDecimal(item.cost, 4),
				]),
			),
		),
	];
}
