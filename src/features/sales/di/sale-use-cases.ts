import { CreateSaleUseCase } from "../domain/use-cases/create-sale";
import { DeleteSaleUseCase } from "../domain/use-cases/delete-sale";
import { GetSaleByFolioUseCase } from "../domain/use-cases/get-sale-by-folio";
import { GetSalesUseCase } from "../domain/use-cases/get-sales";
import { RegisterCreditNoteUseCase } from "../domain/use-cases/register-credit-note";
import { RegisterSalePaymentUseCase } from "../domain/use-cases/register-sale-payment";
import { salePaymentIncomeRepository } from "./sale-payment-income-repository";
import { saleRepository } from "./sale-repository";

export const getSalesUseCase = new GetSalesUseCase(saleRepository);
export const getSaleByFolioUseCase = new GetSaleByFolioUseCase(saleRepository);
export const createSaleUseCase = new CreateSaleUseCase(saleRepository);
export const registerSalePaymentUseCase = new RegisterSalePaymentUseCase(
	saleRepository,
	salePaymentIncomeRepository,
);
export const registerCreditNoteUseCase = new RegisterCreditNoteUseCase(saleRepository);
export const deleteSaleUseCase = new DeleteSaleUseCase(
	saleRepository,
	salePaymentIncomeRepository,
);
