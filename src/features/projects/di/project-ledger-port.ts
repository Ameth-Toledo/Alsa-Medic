import { httpClient } from "../../../core/http/di/http-client";
import { HttpProjectLedgerAdapter } from "../data/repositories/http-project-ledger-adapter";
import type { ProjectLedgerPort } from "../domain/repositories/project-ledger-port";

export const projectLedgerPort: ProjectLedgerPort = new HttpProjectLedgerAdapter(httpClient);
