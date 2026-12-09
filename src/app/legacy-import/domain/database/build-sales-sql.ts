import type { LegacyBackup } from "../models/legacy-backup";
import { buildInsert } from "./build-insert";
import { getQuoteNumber } from "./get-quote-number";
import { sqlDate, sqlDecimal, sqlInteger, sqlText, sqlTimestamp } from "./sql-value";

/** Cotizaciones, ventas, sus renglones y abonos (las ventas apuntan a la cotización de la que nacieron). */
export function buildSalesSql(backup: LegacyBackup): string[] {
	const quoteBySale = new Map(backup.quotes.filter((quote) => quote.saleId).map((quote) => [quote.saleId, quote.id]));

	return [
		...buildInsert(
			"cotizaciones",
			["id", "folio", "numero", "cliente_id", "cliente_nombre", "fecha", "validez_dias", "tasa_iva", "estatus", "notas", "creado_en"],
			backup.quotes.map((quote) => [
				sqlText(quote.id), sqlText(quote.folio), sqlInteger(getQuoteNumber(quote.num, quote.folio)),
				sqlText(quote.clientId), sqlText(quote.clientName), sqlDate(quote.date),
				sqlInteger(quote.validez && quote.validez > 0 ? quote.validez : 15), sqlDecimal(quote.ivaRate ?? 0, 2),
				sqlText(quote.status ?? "borrador"), sqlText(quote.notes), sqlTimestamp(quote.createdAt),
			]),
		),
		...buildInsert(
			"cotizacion_partidas",
			["cotizacion_id", "renglon", "producto_id", "descripcion", "cantidad", "precio"],
			backup.quotes.flatMap((quote) =>
				quote.items.map((item, index) => [
					sqlText(quote.id), sqlInteger(index + 1), sqlText(item.productId), sqlText(item.desc),
					sqlDecimal(item.qty, 2), sqlDecimal(item.price, 4),
				]),
			),
		),
		...buildInsert(
			"ventas",
			["id", "folio", "cliente_id", "proyecto_id", "fecha", "folio_cotizacion", "secuencia_cotizacion", "cotizacion_id", "notas"],
			backup.sales.map((sale) => [
				sqlText(sale.id), sqlText(sale.folio), sqlText(sale.clientId), sqlText(sale.projectId),
				sqlDate(sale.date), sqlText(sale.quote), sqlInteger(sale.quoteSeq), sqlText(quoteBySale.get(sale.id)),
				sqlText(sale.notes),
			]),
		),
		...buildInsert(
			"venta_partidas",
			["venta_id", "renglon", "tipo", "producto_id", "descripcion", "cantidad", "precio"],
			backup.sales.flatMap((sale) =>
				sale.items.map((item, index) => [
					sqlText(sale.id), sqlInteger(index + 1), sqlText(item.kind ?? "producto"), sqlText(item.productId),
					sqlText(item.desc), sqlDecimal(item.qty, 2), sqlDecimal(item.price, 4),
				]),
			),
		),
		...buildInsert(
			"venta_abonos",
			["id", "venta_id", "tipo", "monto", "fecha", "metodo", "referencia", "nota"],
			backup.sales.flatMap((sale) =>
				(sale.movs ?? []).map((mov) => [
					sqlText(mov.id), sqlText(sale.id), sqlText(mov.type), sqlDecimal(mov.amount, 4), sqlDate(mov.date),
					sqlText(mov.method), sqlText(mov.ref), sqlText(mov.note),
				]),
			),
		),
	];
}

