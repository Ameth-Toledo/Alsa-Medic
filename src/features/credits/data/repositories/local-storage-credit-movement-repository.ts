import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { CreditMovement } from "../../domain/models/credit-movement";
import type { CreditMovementRepository } from "../../domain/repositories/credit-movement-repository";

const collection = createLocalStorageCollection<CreditMovement>(
	"alsa-medic-credit-movements",
	[],
);

export const localStorageCreditMovementRepository: CreditMovementRepository = {
	getMovements: () => collection.read(),

	saveMovement: (movement) => {
		const movements = collection.read();
		const exists = movements.some((item) => item.id === movement.id);
		collection.write(
			exists
				? movements.map((item) =>
						item.id === movement.id ? movement : item,
					)
				: [...movements, movement],
		);
	},

	deleteMovementsForCredit: (creditId) => {
		collection.write(
			collection.read().filter((item) => item.creditId !== creditId),
		);
	},
};
