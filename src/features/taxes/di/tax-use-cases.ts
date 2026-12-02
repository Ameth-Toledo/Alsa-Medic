import { GetTaxesOverviewUseCase } from "../domain/use-cases/get-taxes-overview";
import { taxPurchaseRepository } from "./tax-repository";

export const getTaxesOverviewUseCase = new GetTaxesOverviewUseCase(
	taxPurchaseRepository,
);
