import type { MigrationData } from "../domain/models/migration-data";

/**
 * Llaves de localStorage de cada módulo. Son privadas de sus repositorios, por
 * eso se repiten aquí; si un módulo cambia la suya, hay que cambiarla también.
 */
export const migrationStorageKeys: Record<Exclude<keyof MigrationData, "settings">, string> = {
	clients: "alsa-medic-clients",
	suppliers: "alsa-medic-suppliers",
	projects: "alsa-medic-projects",
	products: "alsa-medic-inventory-products",
	inventoryMovements: "alsa-medic-inventory-movements",
	sales: "alsa-medic-sales",
	saleIncomes: "alsa-medic-income-movements",
	purchases: "alsa-medic-purchases",
	supplierPayments: "alsa-medic-supplier-payments",
	transactions: "alsa-medic-transactions",
	credits: "alsa-medic-credits",
	creditMovements: "alsa-medic-credit-movements",
	quotations: "alsa-medic-quotations",
};

export const settingsStorageKey = "alsa-medic-settings";

/** Listas que dependían de las compras y créditos anteriores y deben quedar vacías. */
export const clearedStorageKeys = ["alsa-medic-inventory-entries", "alsa-medic-credit-requests"];
