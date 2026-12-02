import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Credit } from "../../domain/models/credit";
import type { CreditRepository } from "../../domain/repositories/credit-repository";

const collection = createLocalStorageCollection<Credit>(
	"alsa-medic-credits",
	[],
);

export const localStorageCreditRepository: CreditRepository = {
	getCredits: () => collection.read(),

	saveCredit: (credit) => {
		const credits = collection.read();
		const exists = credits.some((item) => item.id === credit.id);
		collection.write(
			exists
				? credits.map((item) => (item.id === credit.id ? credit : item))
				: [...credits, credit],
		);
	},

	deleteCredit: (creditId) => {
		collection.write(collection.read().filter((item) => item.id !== creditId));
	},
};
