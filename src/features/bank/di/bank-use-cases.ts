import { GetBankOverviewUseCase } from "../domain/use-cases/get-bank-overview";
import { bankRepository } from "./bank-repository";

export const getBankOverviewUseCase = new GetBankOverviewUseCase(bankRepository);
