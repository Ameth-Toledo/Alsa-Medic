import { toIsoDate } from "../../../core/lib/format-date";
import { ChangeQuotationStatusUseCase } from "../domain/use-cases/change-quotation-status";
import { ConvertQuotationToSaleUseCase } from "../domain/use-cases/convert-quotation-to-sale";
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
import { quotationSalesPort } from "./quotation-sales-port";

export const getQuotationsUseCase = new GetQuotationsUseCase(quotationRepository);
export const getQuotationByIdUseCase = new GetQuotationByIdUseCase(quotationRepository);
export const saveQuotationUseCase = new SaveQuotationUseCase(quotationRepository);
export const changeQuotationStatusUseCase = new ChangeQuotationStatusUseCase(
	quotationRepository,
);
/** Fecha local de hoy como AAAA-MM-DD. */
const getToday = () => toIsoDate(new Date());

export const convertQuotationToSaleUseCase = new ConvertQuotationToSaleUseCase(
	quotationRepository,
	quotationSalesPort,
	getToday,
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
