import { ChangeQuotationStatusUseCase } from "../domain/use-cases/change-quotation-status";
import { DeleteQuotationUseCase } from "../domain/use-cases/delete-quotation";
import { GetQuotationByIdUseCase } from "../domain/use-cases/get-quotation-by-id";
import { GetQuotationClientStatementUseCase } from "../domain/use-cases/get-quotation-client-statement";
import { GetQuotationFormOptionsUseCase } from "../domain/use-cases/get-quotation-form-options";
import { GetQuotationsUseCase } from "../domain/use-cases/get-quotations";
import { SaveQuotationUseCase } from "../domain/use-cases/save-quotation";
import { quotationClientSalesPort } from "./quotation-client-sales-port";
import { quotationClientsPort } from "./quotation-clients-port";
import { quotationProductsPort } from "./quotation-products-port";
import { quotationRepository } from "./quotation-repository";

export const getQuotationsUseCase = new GetQuotationsUseCase(quotationRepository);
export const getQuotationByIdUseCase = new GetQuotationByIdUseCase(quotationRepository);
export const saveQuotationUseCase = new SaveQuotationUseCase(quotationRepository);
export const changeQuotationStatusUseCase = new ChangeQuotationStatusUseCase(
	quotationRepository,
);
export const deleteQuotationUseCase = new DeleteQuotationUseCase(quotationRepository);
export const getQuotationFormOptionsUseCase = new GetQuotationFormOptionsUseCase(
	quotationClientsPort,
	quotationProductsPort,
);
export const getQuotationClientStatementUseCase = new GetQuotationClientStatementUseCase(
	quotationRepository,
	quotationClientSalesPort,
);
