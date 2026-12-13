import { CreateSaleUseCase } from "../domain/use-cases/create-sale";
import { DeleteSaleUseCase } from "../domain/use-cases/delete-sale";
import { GetSaleBalanceUseCase } from "../domain/use-cases/get-sale-balance";
import { GetSaleByFolioUseCase } from "../domain/use-cases/get-sale-by-folio";
import { GetSalesUseCase } from "../domain/use-cases/get-sales";
import { UpdateSaleUseCase } from "../domain/use-cases/update-sale";
import { RegisterCreditNoteUseCase } from "../domain/use-cases/register-credit-note";
import { RegisterSalePaymentUseCase } from "../domain/use-cases/register-sale-payment";
import { saleRepository } from "./sale-repository";

export const getSaleBalanceUseCase = new GetSaleBalanceUseCase();
export const getSalesUseCase = new GetSalesUseCase(saleRepository);
export const getSaleByFolioUseCase = new GetSaleByFolioUseCase(saleRepository);
export const createSaleUseCase = new CreateSaleUseCase(saleRepository);
export const registerSalePaymentUseCase = new RegisterSalePaymentUseCase(saleRepository);
export const registerCreditNoteUseCase = new RegisterCreditNoteUseCase(saleRepository);
export const deleteSaleUseCase = new DeleteSaleUseCase(saleRepository);
export const updateSaleUseCase = new UpdateSaleUseCase(saleRepository);
