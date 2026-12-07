import { httpClient } from "../../../core/http/di/http-client";
import { HttpSaleRepository } from "../data/repositories/http-sale-repository";
import type { SaleRepository } from "../domain/repositories/sale-repository";

export const saleRepository: SaleRepository = new HttpSaleRepository(httpClient);
