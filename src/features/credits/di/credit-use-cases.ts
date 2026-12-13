import { CreateCreditUseCase } from "../domain/use-cases/create-credit";
import { DeleteCreditUseCase } from "../domain/use-cases/delete-credit";
import { GetCreditDetailUseCase } from "../domain/use-cases/get-credit-detail";
import { GetCreditsOverviewUseCase } from "../domain/use-cases/get-credits-overview";
import { RegisterCreditPaymentUseCase } from "../domain/use-cases/register-credit-payment";
import { creditRepository } from "./credit-repository";

export const getCreditsOverviewUseCase = new GetCreditsOverviewUseCase(creditRepository);
export const createCreditUseCase = new CreateCreditUseCase(creditRepository);
export const registerCreditPaymentUseCase = new RegisterCreditPaymentUseCase(creditRepository);
export const deleteCreditUseCase = new DeleteCreditUseCase(creditRepository);
export const getCreditDetailUseCase = new GetCreditDetailUseCase(creditRepository);
