import { keepUniqueKeys } from "./cleaning/keep-unique-keys";
import { cleanLegacyCredits } from "./cleaning/clean-legacy-credits";
import { cleanLegacyProducts, cleanLegacyProjects } from "./cleaning/clean-legacy-catalogs";
import { cleanLegacyStockMoves, cleanLegacyTransactions } from "./cleaning/clean-legacy-movements";
import { cleanLegacyClients, cleanLegacySuppliers } from "./cleaning/clean-legacy-parties";
import { cleanLegacyPurchases } from "./cleaning/clean-legacy-purchases";
import { cleanLegacyQuotes, cleanLegacySales } from "./cleaning/clean-legacy-sales";
import { tidyText } from "./cleaning/tidy-text";
import type { CleaningContext } from "./models/cleaning-context";
import type { LegacyBackup } from "./models/legacy-backup";

/**
 * Limpia el respaldo antes de convertirlo: espacios y vacíos, correos y RFC,
 * largos máximos de la base, importes y fechas válidos, y referencias que sí
 * existan. El orden importa: cada paso se apoya en lo ya limpio.
 */
export function cleanLegacyBackup(backup: LegacyBackup, context: CleaningContext): LegacyBackup {
	const clients = cleanLegacyClients(keepUniqueKeys(backup.clients, "Clientes", context), context);
	const suppliers = cleanLegacySuppliers(keepUniqueKeys(backup.suppliers, "Proveedores", context), context);
	const projects = cleanLegacyProjects(keepUniqueKeys(backup.projects, "Proyectos", context), clients, context);
	const products = cleanLegacyProducts(keepUniqueKeys(backup.products, "Productos", context), projects, context);
	const sales = cleanLegacySales(keepUniqueKeys(backup.sales, "Ventas", context), clients, projects, products, context);
	const quotes = cleanLegacyQuotes(keepUniqueKeys(backup.quotes, "Cotizaciones", context), clients, products, sales, context);
	const supMoves = cleanLegacyPurchases(keepUniqueKeys(backup.supMoves, "Compras", context), suppliers, projects, products, context);
	const credits = cleanLegacyCredits(keepUniqueKeys(backup.credits, "Créditos", context), context);
	const stockMoves = cleanLegacyStockMoves(keepUniqueKeys(backup.stockMoves, "Movimientos de inventario", context), products, context);
	const txns = cleanLegacyTransactions(
		keepUniqueKeys(backup.txns, "Movimientos del libro", context),
		{ clients, suppliers, projects, sales, purchases: supMoves, credits },
		context,
	);

	return {
		...backup,
		meta: {
			...backup.meta,
			business: tidyText(backup.meta.business, context, { max: 150 }),
			tagline: tidyText(backup.meta.tagline, context, { max: 255 }),
			currency: tidyText(backup.meta.currency, context, { max: 3 })?.toUpperCase(),
			theme: ["light", "dark"].includes(backup.meta.theme ?? "") ? backup.meta.theme : undefined,
			incomeCats: (backup.meta.incomeCats ?? []).flatMap((name) => tidyText(typeof name === "string" ? name : undefined, context, { max: 80 }) ?? []),
			expenseCats: (backup.meta.expenseCats ?? []).flatMap((name) => tidyText(typeof name === "string" ? name : undefined, context, { max: 80 }) ?? []),
		},
		seq: Object.fromEntries(Object.entries(backup.seq).filter(([key, value]) => /^[A-Za-z_]{1,20}$/.test(key) && Number.isFinite(value) && value >= 0)),
		clients,
		suppliers,
		projects,
		products,
		sales,
		quotes,
		supMoves,
		credits,
		stockMoves,
		txns,
	};
}
