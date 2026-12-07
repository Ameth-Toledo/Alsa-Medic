import { httpClient } from "../../../core/http/di/http-client";
import { HttpBankRepository } from "../data/repositories/http-bank-repository";
import type { BankRepository } from "../domain/repositories/bank-repository";

export const bankRepository: BankRepository = new HttpBankRepository(httpClient);
