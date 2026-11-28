import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierRepository } from "../../domain/repositories/supplier-repository";
import { seedSuppliers } from "../constants/seed-suppliers";

const collection = createLocalStorageCollection<Supplier>(
	"alsa-medic-suppliers",
	seedSuppliers,
);

export const localStorageSupplierRepository: SupplierRepository = {
	getSuppliers: () => collection.read(),

	deleteSupplier: (id) => {
		collection.write(collection.read().filter((item) => item.id !== id));
	},

	saveSupplier: (supplier) => {
		const suppliers = collection.read();
		const exists = suppliers.some((item) => item.id === supplier.id);
		collection.write(
			exists
				? suppliers.map((item) => (item.id === supplier.id ? supplier : item))
				: [...suppliers, supplier],
		);
	},
};
