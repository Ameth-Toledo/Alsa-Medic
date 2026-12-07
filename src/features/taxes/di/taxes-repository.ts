import { httpClient } from "../../../core/http/di/http-client";
import { HttpTaxesRepository } from "../data/repositories/http-taxes-repository";
import type { TaxesRepository } from "../domain/repositories/taxes-repository";

export const taxesRepository: TaxesRepository = new HttpTaxesRepository(httpClient);
