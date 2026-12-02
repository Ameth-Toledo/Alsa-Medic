import { localStorageCreditMovementRepository } from "../data/repositories/local-storage-credit-movement-repository";
import type { CreditMovementRepository } from "../domain/repositories/credit-movement-repository";

export const creditMovementRepository: CreditMovementRepository =
	localStorageCreditMovementRepository;
