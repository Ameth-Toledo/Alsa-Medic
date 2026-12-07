import { httpClient } from "../../../core/http/di/http-client";
import { HttpQuotationRepository } from "../data/repositories/http-quotation-repository";
import type { QuotationRepository } from "../domain/repositories/quotation-repository";

export const quotationRepository: QuotationRepository = new HttpQuotationRepository(httpClient);
