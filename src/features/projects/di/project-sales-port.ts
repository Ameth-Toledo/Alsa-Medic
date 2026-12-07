import { httpClient } from "../../../core/http/di/http-client";
import { HttpProjectSalesAdapter } from "../data/repositories/http-project-sales-adapter";
import type { ProjectSalesPort } from "../domain/repositories/project-sales-port";

export const projectSalesPort: ProjectSalesPort = new HttpProjectSalesAdapter(httpClient);
