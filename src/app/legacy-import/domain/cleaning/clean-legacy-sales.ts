import type { CleaningContext } from "../models/cleaning-context";
import type { LegacyClient } from "../models/legacy-client";
import type { LegacyProduct } from "../models/legacy-product";
import type { LegacyProject } from "../models/legacy-project";
import type { LegacyQuote } from "../models/legacy-quote";
import type { LegacySale } from "../models/legacy-sale";
import { isPositive } from "./is-positive";
import { isValidDate } from "./is-valid-date";
import { tidyText } from "./tidy-text";

/** Quita la referencia si apunta a algo que ya no existe (la base la rechazaría). */
function knownOrUndefined(
	value: string | undefined,
	known: Set<string>,
	owner: string,
	what: string,
	context: CleaningContext,
) {
	const id = value?.trim();
	if (!id) return undefined;
	if (known.has(id)) return id;
	context.warn(`${owner}: ${what} ya no existe; quedó sin ese dato.`);
	context.fixed("Referencias a registros que no existen quitadas");
	return undefined;
}

export function cleanLegacySales(
	sales: LegacySale[],
	clients: LegacyClient[],
	projects: LegacyProject[],
	products: LegacyProduct[],
	context: CleaningContext,
): LegacySale[] {
	const clientIds = new Set(clients.map((item) => item.id));
	const projectIds = new Set(projects.map((item) => item.id));
	const productIds = new Set(products.map((item) => item.id));
	const quoteFolios = new Set<string>();

	return sales.flatMap((sale) => {
		if (!isValidDate(sale.date)) {
			context.warn(`Venta ${sale.folio}: su fecha «${sale.date}» no es válida; se omitió la venta.`);
			return [];
		}

		const items = (sale.items ?? []).flatMap((item) => {
			if (!isPositive(item.qty, 2) || !(item.price >= 0)) {
				context.warn(`Venta ${sale.folio}: se quitó un renglón con cantidad o precio inválidos.`);
				context.fixed("Renglones con cantidad o precio inválidos quitados");
				return [];
			}
			return [{
				...item,
				desc: tidyText(item.desc, context, { max: 500 }) ?? "Sin descripción",
				kind: item.kind?.trim().toLowerCase(),
				productId: knownOrUndefined(item.productId, productIds, `Venta ${sale.folio}`, "un producto", context),
			}];
		});

		const movs = (sale.movs ?? []).flatMap((mov) => {
			if (mov.type && mov.type.trim().toLowerCase() !== "abono") {
				context.warn(`Venta ${sale.folio}: se omitió un movimiento de tipo "${mov.type}"; revisa si era una devolución o nota de crédito.`);
				context.fixed("Movimientos de venta que no son abonos omitidos");
				return [];
			}
			if (!isValidDate(mov.date) || !isPositive(mov.amount, 4)) {
				context.warn(`Venta ${sale.folio}: se quitó un abono con monto o fecha inválidos.`);
				context.fixed("Abonos con monto o fecha inválidos quitados");
				return [];
			}
			return [{
				...mov,
				type: mov.type?.trim().toLowerCase() || "abono",
				method: tidyText(mov.method, context, { max: 40 }),
				ref: tidyText(mov.ref, context, { max: 100 }),
				note: tidyText(mov.note, context, { max: 500 }),
			}];
		});

		let quote = tidyText(sale.quote, context, { max: 30 });
		if (quote && quoteFolios.has(quote)) {
			context.warn(`Venta ${sale.folio}: el folio de cotización ${quote} ya lo usa otra venta; se quitó.`);
			quote = undefined;
		}
		if (quote) quoteFolios.add(quote);

		return [{
			...sale,
			quote,
			clientId: knownOrUndefined(sale.clientId, clientIds, `Venta ${sale.folio}`, "su cliente", context),
			projectId: knownOrUndefined(sale.projectId, projectIds, `Venta ${sale.folio}`, "su proyecto", context),
			items,
			movs,
			notes: tidyText(sale.notes, context, { multiline: true }),
		}];
	});
}

export function cleanLegacyQuotes(
	quotes: LegacyQuote[],
	clients: LegacyClient[],
	products: LegacyProduct[],
	sales: LegacySale[],
	context: CleaningContext,
): LegacyQuote[] {
	const clientIds = new Set(clients.map((item) => item.id));
	const productIds = new Set(products.map((item) => item.id));
	const saleIds = new Set(sales.map((item) => item.id));
	const usedSales = new Set<string>();

	return quotes.flatMap((quote) => {
		if (!isValidDate(quote.date)) {
			context.warn(`Cotización ${quote.folio}: su fecha «${quote.date}» no es válida; se omitió.`);
			return [];
		}

		let saleId = knownOrUndefined(quote.saleId, saleIds, `Cotización ${quote.folio}`, "su venta", context);
		if (saleId && usedSales.has(saleId)) {
			context.warn(`Cotización ${quote.folio}: su venta ya está enlazada a otra cotización; se quitó el enlace.`);
			saleId = undefined;
		}
		if (saleId) usedSales.add(saleId);

		return [{
			...quote,
			clientId: knownOrUndefined(quote.clientId, clientIds, `Cotización ${quote.folio}`, "su cliente", context),
			clientName: tidyText(quote.clientName, context, { max: 200 }) ?? "Sin nombre",
			status: quote.status?.trim().toLowerCase(),
			notes: tidyText(quote.notes, context, { multiline: true }),
			saleId,
			items: (quote.items ?? []).flatMap((item) => {
				if (!isPositive(item.qty, 2) || !(item.price >= 0)) {
					context.warn(`Cotización ${quote.folio}: se quitó un renglón con cantidad o precio inválidos.`);
					context.fixed("Renglones con cantidad o precio inválidos quitados");
					return [];
				}
				return [{
					...item,
					desc: tidyText(item.desc, context, { max: 500 }) ?? "Sin descripción",
					productId: knownOrUndefined(item.productId, productIds, `Cotización ${quote.folio}`, "un producto", context),
				}];
			}),
		}];
	});
}
