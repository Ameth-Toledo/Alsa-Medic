import { httpClient } from "../../../core/http/di/http-client";
import { HttpCreditRequestRepository } from "../data/repositories/http-credit-request-repository";
import { HttpTransactionRepository } from "../data/repositories/http-transaction-repository";
import type { CreditRequestRepository } from "../domain/repositories/credit-request-repository";
import type { TransactionRepository } from "../domain/repositories/transaction-repository";

export const transactionRepository: TransactionRepository = new HttpTransactionRepository(httpClient);
export const creditRequestRepository: CreditRequestRepository = new HttpCreditRequestRepository(httpClient);
