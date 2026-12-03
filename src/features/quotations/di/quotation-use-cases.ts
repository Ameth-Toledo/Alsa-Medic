import { GetQuotationFormOptionsUseCase } from "../domain/use-cases/get-quotation-form-options";
import { GetQuotationsUseCase } from "../domain/use-cases/get-quotations";
import { SaveQuotationUseCase } from "../domain/use-cases/save-quotation";
import { quotationClientsPort } from "./quotation-clients-port";
import { quotationProductsPort } from "./quotation-products-port";
import { quotationRepository } from "./quotation-repository";

export const getQuotationsUseCase = new GetQuotationsUseCase(quotationRepository);
export const saveQuotationUseCase = new SaveQuotationUseCase(quotationRepository);
export const getQuotationFormOptionsUseCase = new GetQuotationFormOptionsUseCase(
	quotationClientsPort,
	quotationProductsPort,
);
