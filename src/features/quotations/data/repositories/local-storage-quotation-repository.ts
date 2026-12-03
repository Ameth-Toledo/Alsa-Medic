import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Quotation } from "../../domain/models/quotation";
import type { QuotationRepository } from "../../domain/repositories/quotation-repository";
import { seedQuotations } from "../constants/seed-quotations";

const collection = createLocalStorageCollection<Quotation>(
	"alsa-medic-quotations",
	seedQuotations,
);

export const localStorageQuotationRepository: QuotationRepository = {
	getQuotations: () => collection.read(),

	saveQuotation: (quotation) => {
		const quotations = collection.read();
		const exists = quotations.some((item) => item.id === quotation.id);
		collection.write(
			exists
				? quotations.map((item) => (item.id === quotation.id ? quotation : item))
				: [...quotations, quotation],
		);
	},
	deleteQuotation: (id) => {
		collection.write(collection.read().filter((item) => item.id !== id));
	},
};
