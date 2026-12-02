import { localStorageCreditRepository } from "../data/repositories/local-storage-credit-repository";
import type { CreditRepository } from "../domain/repositories/credit-repository";

export const creditRepository: CreditRepository = localStorageCreditRepository;
