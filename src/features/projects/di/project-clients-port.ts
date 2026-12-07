import { httpClient } from "../../../core/http/di/http-client";
import { HttpProjectClientsAdapter } from "../data/repositories/http-project-clients-adapter";
import type { ProjectClientsPort } from "../domain/repositories/project-clients-port";

export const projectClientsPort: ProjectClientsPort = new HttpProjectClientsAdapter(httpClient);
