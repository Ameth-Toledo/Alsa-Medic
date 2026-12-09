import { roundMoney } from "../../../core/lib/round-money";
import { cleanLegacyBackup } from "./clean-legacy-backup";
import { createCleaningContext } from "./cleaning/create-cleaning-context";
import { buildMigrationLookups } from "./build-migration-lookups";
import { createMigrationWarnings } from "./create-migration-warnings";
import { createMovementNumbers } from "./create-movement-numbers";
import { getLedgerBalance } from "./get-ledger-balance";
import { mapLegacyClients } from "./mappers/map-legacy-clients";
import { mapLegacyCredits } from "./mappers/map-legacy-credits";
import { mapLegacyManualTransactions } from "./mappers/map-legacy-manual-transactions";
import { mapLegacyProducts } from "./mappers/map-legacy-products";
import { mapLegacyProjects } from "./mappers/map-legacy-projects";
import { mapLegacyPurchases } from "./mappers/map-legacy-purchases";
import { mapLegacyQuotes } from "./mappers/map-legacy-quotes";
import { mapLegacySales } from "./mappers/map-legacy-sales";
import { mapLegacySettings } from "./mappers/map-legacy-settings";
import { mapLegacyStockMoves } from "./mappers/map-legacy-stock-moves";
import { mapLegacySuppliers } from "./mappers/map-legacy-suppliers";
import type { LegacyBackup } from "./models/legacy-backup";
import type { MigrationPlan } from "./models/migration-plan";

/** Diferencia aceptada por redondeos (el sistema anterior guardaba hasta 4 decimales). */
const BALANCE_TOLERANCE = 0.05;

/** Traduce todo el respaldo anterior; no escribe nada. */
export function buildMigrationPlan(original: LegacyBackup): MigrationPlan {
	const cleaning = createCleaningContext();
	const backup = cleanLegacyBackup(original, cleaning.context);
	const { warnings, list } = createMigrationWarnings();
	const lookups = buildMigrationLookups(backup);
	const numbers = createMovementNumbers(backup.txns);
	const consumed = new Set<string>();

	const clients = mapLegacyClients(backup.clients);
	const suppliers = mapLegacySuppliers(backup.suppliers);
	const projects = mapLegacyProjects(backup.projects, lookups, warnings);
	const products = mapLegacyProducts(backup.products);
	const inventoryMovements = mapLegacyStockMoves(backup.stockMoves, products, lookups, warnings);
	const { sales, incomes } = mapLegacySales(backup.sales, backup.txns, lookups, numbers, consumed, warnings);
	const purchases = mapLegacyPurchases(backup.supMoves, suppliers, backup.txns, numbers, consumed, warnings);
	const credits = mapLegacyCredits(backup.credits, backup.txns, numbers, consumed, warnings);
	const manual = mapLegacyManualTransactions(backup.txns, consumed, numbers, warnings);
	const quotations = mapLegacyQuotes(backup.quotes, lookups, warnings);

	const transactions = [...purchases.transactions, ...credits.transactions, ...manual].sort(
		(left, right) => left.number - right.number,
	);

	const before = getLedgerBalance(backup.txns);
	const after = roundMoney(
		getLedgerBalance(transactions) + getLedgerBalance(incomes.map((income) => ({ type: "Ingreso", amount: income.amount }))),
	);
	if (Math.abs(before - after) > BALANCE_TOLERANCE) {
		warnings.add(`El balance de ingresos y egresos cambió: antes ${before}, ahora ${after}. Revisa los movimientos.`);
	}
	if (backup.pos.length > 0) {
		warnings.add(`${backup.pos.length} orden(es) de compra no se migraron: el sistema nuevo no maneja órdenes de compra (sus compras y existencias sí quedaron).`);
	}

	return {
		data: {
			clients,
			suppliers,
			projects,
			products,
			inventoryMovements,
			sales,
			saleIncomes: incomes,
			purchases: purchases.purchases,
			supplierPayments: purchases.payments,
			transactions,
			credits: credits.credits,
			creditMovements: credits.movements,
			quotations,
			settings: mapLegacySettings(backup.meta),
		},
		report: {
			counts: [
				{ label: "Clientes", count: clients.length },
				{ label: "Proveedores", count: suppliers.length },
				{ label: "Proyectos", count: projects.length },
				{ label: "Productos de inventario", count: products.length },
				{ label: "Movimientos de inventario", count: inventoryMovements.length },
				{ label: "Cotizaciones", count: quotations.length },
				{ label: "Ventas", count: sales.length },
				{ label: "Abonos de ventas", count: incomes.length },
				{ label: "Compras a proveedores", count: purchases.purchases.length },
				{ label: "Créditos", count: credits.credits.length },
				{ label: "Movimientos de Ingresos y Egresos", count: transactions.length + incomes.length },
			],
			cleanups: cleaning.cleanups(),
			warnings: [...cleaning.warnings(), ...list()],
		},
	};
}
