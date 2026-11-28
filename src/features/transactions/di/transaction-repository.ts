import { localStorageCreditRequestRepository } from "../data/repositories/local-storage-credit-request-repository";
import { localStorageTransactionRepository } from "../data/repositories/local-storage-transaction-repository";
import type { CreditRequestRepository } from "../domain/repositories/credit-request-repository";
import type { TransactionRepository } from "../domain/repositories/transaction-repository";

export const transactionRepository: TransactionRepository =
	localStorageTransactionRepository;
export const creditRequestRepository: CreditRequestRepository =
	localStorageCreditRequestRepository;
