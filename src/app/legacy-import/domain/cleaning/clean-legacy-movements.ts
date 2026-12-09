import type { CleaningContext } from "../models/cleaning-context";
import type { LedgerSources } from "../models/ledger-sources";
import type { LegacyProduct } from "../models/legacy-product";
import type { LegacyStockMove } from "../models/legacy-stock-move";
import type { LegacyTransaction } from "../models/legacy-transaction";
import { isPositive } from "./is-positive";
import { isValidDate } from "./is-valid-date";
import { tidyText } from "./tidy-text";

export function cleanLegacyStockMoves(
	moves: LegacyStockMove[],
	products: LegacyProduct[],
	context: CleaningContext,
): LegacyStockMove[] {
	const productIds = new Set(products.map((item) => item.id));

	return moves.flatMap((move) => {
		const type = move.type?.trim().toLowerCase();
		if (!productIds.has(move.productId) || !isPositive(move.qty, 2) || !isValidDate(move.date) || (type !== "entrada" && type !== "salida")) {
			context.warn(`Se omitió un movimiento de inventario inválido (producto ${move.productId}, ${move.date}).`);
			context.fixed("Movimientos de inventario inválidos quitados");
			return [];
		}
		return [{ ...move, type, note: tidyText(move.note, context, { max: 500 }), ref: tidyText(move.ref, context) }];
	});
}

/** Movimientos del libro: positivos, con fecha válida y con enlaces que sí existen. */
export function cleanLegacyTransactions(
	txns: LegacyTransaction[],
	sources: LedgerSources,
	context: CleaningContext,
): LegacyTransaction[] {
	const clientIds = new Set(sources.clients.map((item) => item.id));
	const supplierIds = new Set(sources.suppliers.map((item) => item.id));
	const projectIds = new Set(sources.projects.map((item) => item.id));
	const abonos = new Set(sources.sales.flatMap((sale) => (sale.movs ?? []).map((mov) => `${sale.id}|${mov.id}`)));
	const purchaseIds = new Set(sources.purchases.map((item) => item.id));
	const creditIds = new Set(sources.credits.map((item) => item.id));
	const paymentIds = new Set(sources.credits.flatMap((credit) => (credit.pagos ?? []).map((payment) => payment.id)));
	const folios = new Set<string>();

	const known = (value: string | undefined, ids: Set<string>) => {
		const id = value?.trim();
		if (!id) return undefined;
		if (ids.has(id)) return id;
		context.fixed("Referencias a registros que no existen quitadas");
		return undefined;
	};

	const refExists = (ref: string) => {
		if (ref.includes("|")) return abonos.has(ref);
		if (ref.startsWith("sup:")) return purchaseIds.has(ref.slice(4));
		if (ref.startsWith("cred:")) return creditIds.has(ref.slice(5));
		if (ref.startsWith("credpay:")) return paymentIds.has(ref.slice(8));
		return false;
	};

	return txns.flatMap((txn) => {
		const type = txn.type?.trim().toLowerCase();
		if (!isPositive(txn.amount, 4) || !isValidDate(txn.date) || (type !== "ingreso" && type !== "egreso")) {
			context.warn(`Se omitió el movimiento ${txn.folio} (${txn.desc ?? txn.category}): monto, fecha o tipo inválidos.`);
			context.fixed("Movimientos del libro inválidos quitados");
			return [];
		}
		if (folios.has(txn.folio)) context.warn(`El folio ${txn.folio} está repetido en el libro; revísalo.`);
		folios.add(txn.folio);

		const ref = tidyText(txn.ref, context);
		let validRef = ref;
		if (ref && !refExists(ref)) {
			context.warn(`Movimiento ${txn.folio}: su origen (${ref}) ya no existe; se importó sin enlace.`);
			context.fixed("Enlaces del libro a registros que no existen quitados");
			validRef = undefined;
		}

		return [{
			...txn,
			type,
			category: tidyText(txn.category, context, { max: 80 }) ?? (type === "ingreso" ? "Otros ingresos" : "Otros egresos"),
			desc: tidyText(txn.desc, context, { max: 500 }),
			method: tidyText(txn.method, context, { max: 40 }),
			projectId: known(txn.projectId, projectIds),
			clientId: known(txn.clientId, clientIds),
			supplierId: known(txn.supplierId, supplierIds),
			ref: validRef,
		}];
	});
}
