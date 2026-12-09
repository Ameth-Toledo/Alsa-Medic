import type { LegacyBackup } from "../models/legacy-backup";
import { buildInsert } from "./build-insert";
import { sqlDate, sqlDecimal, sqlInteger, sqlText, sqlTimestamp } from "./sql-value";

/** Créditos recibidos y sus pagos (el esquema guarda el monto; no el capital ni el interés). */
export function buildCreditsSql(backup: LegacyBackup): string[] {
	return [
		...buildInsert(
			"creditos",
			["id", "folio", "acreedor", "monto", "modalidad", "tasa", "total_pagar", "plazo", "fecha_inicio", "nota", "creado_en"],
			backup.credits.map((credit) => [
				sqlText(credit.id), sqlText(credit.folio), sqlText(credit.acreedor), sqlDecimal(credit.monto, 4),
				sqlText(credit.mode ?? ((credit.tasa ?? 0) > 0 ? "tasa" : "importe")), sqlDecimal(credit.tasa ?? 0, 4),
				sqlDecimal(credit.totalPagar ?? 0, 4), sqlInteger(credit.plazo), sqlDate(credit.fechaInicio),
				sqlText(credit.note), sqlTimestamp(credit.createdAt),
			]),
		),
		...buildInsert(
			"credito_pagos",
			["id", "credito_id", "fecha", "monto", "metodo", "nota"],
			backup.credits.flatMap((credit) =>
				(credit.pagos ?? []).map((payment) => [
					sqlText(payment.id), sqlText(credit.id), sqlDate(payment.date), sqlDecimal(payment.amount, 4),
					sqlText(undefined), sqlText(payment.note),
				]),
			),
		),
	];
}
