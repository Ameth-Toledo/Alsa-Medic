import { httpClient } from "../../../core/http/di/http-client";
import { HttpCreditRepository } from "../data/repositories/http-credit-repository";
import type { CreditRepository } from "../domain/repositories/credit-repository";

export const creditRepository: CreditRepository = new HttpCreditRepository(httpClient);
