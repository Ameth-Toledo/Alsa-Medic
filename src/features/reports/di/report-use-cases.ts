import { GetReportsOverviewUseCase } from "../domain/use-cases/get-reports-overview";
import { reportsRepository } from "./reports-repository";

export const getReportsOverviewUseCase = new GetReportsOverviewUseCase(reportsRepository);
