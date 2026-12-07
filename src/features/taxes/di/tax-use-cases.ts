import { GetTaxesOverviewUseCase } from "../domain/use-cases/get-taxes-overview";
import { taxesRepository } from "./taxes-repository";

export const getTaxesOverviewUseCase = new GetTaxesOverviewUseCase(taxesRepository);
