import { GetReportsOverviewUseCase } from "../domain/use-cases/get-reports-overview";
import { reportsSourceRepository } from "./reports-source-repository";

export const getReportsOverviewUseCase = new GetReportsOverviewUseCase(
	reportsSourceRepository,
);
