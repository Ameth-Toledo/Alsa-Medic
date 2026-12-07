import { httpClient } from "../../../core/http/di/http-client";
import { HttpSaleFormOptionsRepository } from "../data/repositories/http-sale-form-options-repository";
import type { SaleFormOptionsRepository } from "../domain/repositories/sale-form-options-repository";

export const saleFormOptionsRepository: SaleFormOptionsRepository = new HttpSaleFormOptionsRepository(httpClient);
