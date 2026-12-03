import { localStorageQuotationRepository } from "../data/repositories/local-storage-quotation-repository";
import type { QuotationRepository } from "../domain/repositories/quotation-repository";

export const quotationRepository: QuotationRepository = localStorageQuotationRepository;
