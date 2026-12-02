import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { CreditRequest } from "../../domain/models/credit-request";
import type { CreditRequestRepository } from "../../domain/repositories/credit-request-repository";

const collection = createLocalStorageCollection<CreditRequest>(
	"alsa-medic-credit-requests",
	[],
);

export const localStorageCreditRequestRepository: CreditRequestRepository = {
	saveCreditRequest: (request) => {
		collection.write([
			...collection.read().filter((item) => item.id !== request.id),
			request,
		]);
	},
};
