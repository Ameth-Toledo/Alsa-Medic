import type { CleaningContext } from "../models/cleaning-context";
import type { LegacyBackup } from "../models/legacy-backup";
import { buildInsert } from "./build-insert";
import { sqlBoolean, sqlDate, sqlDecimal, sqlNull, sqlText } from "./sql-value";

type StockOrigin = "inicial" | "ajuste" | "compra" | "venta";

function getStockOrigin(ref: string | undefined, saleIds: Set<string>, purchaseIds: Set<string>, context: CleaningContext) {
	if (ref === "init") return { origin: "inicial" as StockOrigin };
	if (ref === "adjust") return { origin: "ajuste" as StockOrigin };
	if (ref?.startsWith("sup:") && purchaseIds.has(ref.slice(4))) return { origin: "compra" as StockOrigin, purchaseId: ref.slice(4) };
	if (ref && saleIds.has(ref)) return { origin: "venta" as StockOrigin, saleId: ref };

	context.fixed("Movimientos de inventario sin origen claro marcados como ajuste");
	return { origin: "ajuste" as StockOrigin };
}

/** Movimientos de inventario y flujo de dinero, con sus enlaces como llaves foráneas en vez del texto `ref`. */
export function buildMovementsSql(backup: LegacyBackup, context: CleaningContext): string[] {
	const saleIds = new Set(backup.sales.map((sale) => sale.id));
	const purchaseIds = new Set(backup.supMoves.map((move) => move.id));
	const used = new Set<string>();
	// La base exige que cada venta, compra o crédito tenga a lo más un movimiento del libro.
	const claim = (kind: string, id: string | undefined, folio: string) => {
		if (!id) return sqlNull;
		const key = `${kind}:${id}`;
		if (used.has(key)) {
			context.warn(`Movimiento ${folio}: su origen ya está enlazado a otro movimiento; quedó sin enlace.`);
			return sqlNull;
		}
		used.add(key);
		return sqlText(id);
	};

	return [
		...buildInsert(
			"inventario_movimientos",
			["id", "producto_id", "tipo", "cantidad", "fecha", "nota", "origen", "venta_id", "compra_id"],
			backup.stockMoves.map((move) => {
				const { origin, saleId, purchaseId } = getStockOrigin(move.ref, saleIds, purchaseIds, context) as {
					origin: StockOrigin;
					saleId?: string;
					purchaseId?: string;
				};
				return [
					sqlText(move.id), sqlText(move.productId), sqlText(move.type), sqlDecimal(move.qty, 2), sqlDate(move.date),
					sqlText(move.note), sqlText(origin), sqlText(saleId), sqlText(purchaseId),
				];
			}),
		),
		...buildInsert(
			"transacciones",
			[
				"id", "folio", "fecha", "tipo", "categoria_id", "monto", "descripcion", "automatica", "metodo", "proyecto_id",
				"cliente_id", "proveedor_id", "abono_id", "compra_id", "credito_id", "credito_pago_id",
			],
			backup.txns.map((txn) => {
				const ref = txn.ref ?? "";
				const abono = ref.includes("|") ? ref.split("|")[1] : undefined;
				const compra = ref.startsWith("sup:") ? ref.slice(4) : undefined;
				const credito = ref.startsWith("cred:") ? ref.slice(5) : undefined;
				const pago = ref.startsWith("credpay:") ? ref.slice(8) : undefined;

				return [
					sqlText(txn.id), sqlText(txn.folio), sqlDate(txn.date), sqlText(txn.type),
					`(SELECT id FROM categorias WHERE tipo = ${sqlText(txn.type)} AND nombre = ${sqlText(txn.category)})`,
					sqlDecimal(txn.amount, 4), sqlText(txn.desc), sqlBoolean(Boolean(txn.auto)), sqlText(txn.method),
					sqlText(txn.projectId), sqlText(txn.clientId), sqlText(txn.supplierId),
					claim("abono", abono, txn.folio), claim("compra", compra, txn.folio),
					claim("credito", credito, txn.folio), claim("pago", pago, txn.folio),
				];
			}),
		),
	];
}
