import { httpClient } from "../../../core/http/di/http-client";
import { HttpDashboardRepository } from "../data/repositories/http-dashboard-repository";
import type { DashboardRepository } from "../domain/repositories/dashboard-repository";

export const dashboardRepository: DashboardRepository = new HttpDashboardRepository(httpClient);
