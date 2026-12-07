import { GetDashboardUseCase } from "../domain/use-cases/get-dashboard";
import { dashboardRepository } from "./dashboard-repository";

export const getDashboardUseCase = new GetDashboardUseCase(dashboardRepository);
