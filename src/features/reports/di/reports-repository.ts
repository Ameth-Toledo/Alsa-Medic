import { httpClient } from "../../../core/http/di/http-client";
import { HttpReportsRepository } from "../data/repositories/http-reports-repository";
import type { ReportsRepository } from "../domain/repositories/reports-repository";

export const reportsRepository: ReportsRepository = new HttpReportsRepository(httpClient);
