import { transactionRepository } from "../../transactions/di/transaction-repository";
import { ProjectLedgerAdapter } from "../data/repositories/project-ledger-adapter";
import type { ProjectLedgerPort } from "../domain/repositories/project-ledger-port";

export const projectLedgerPort: ProjectLedgerPort = new ProjectLedgerAdapter(
	transactionRepository,
);
