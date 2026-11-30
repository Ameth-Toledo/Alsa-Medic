import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { InventoryEntry } from "../../domain/models/inventory-entry";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryRepository } from "../../domain/repositories/inventory-repository";

/** Catálogo de ejemplo hasta que exista el módulo de Inventario. */
const sampleProducts: InventoryProduct[] = [
	{ id: "art-1", name: "Guantes de nitrilo talla M", unitCost: 142 },
	{ id: "art-2", name: "Jeringa 5 ml (caja con 100)", unitCost: 180 },
	{ id: "art-3", name: "Gasa estéril 10 × 10", unitCost: 95 },
	{ id: "art-4", name: "Cubrebocas tricapa (caja con 50)", unitCost: 48 },
	{ id: "art-5", name: "Baumanómetro digital", unitCost: 620 },
];

const entries = createLocalStorageCollection<InventoryEntry>(
	"alsa-medic-inventory-entries",
	[],
);

export const localInventoryRepository: InventoryRepository = {
	getProducts: () => sampleProducts,
	deleteEntriesByPurchase: (purchaseId) => {
		entries.write(entries.read().filter((item) => item.purchaseId !== purchaseId));
	},
	saveEntry: (entry) => {
		entries.write([...entries.read(), entry]);
	},
};
