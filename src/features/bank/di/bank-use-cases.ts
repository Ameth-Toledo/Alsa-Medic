import { getTransactionsUseCase } from "../../transactions/di/transaction-use-cases";
import { BankLedgerAdapter } from "../data/repositories/bank-ledger-adapter";
import { GetBankOverviewUseCase } from "../domain/use-cases/get-bank-overview";
import { GetInventoryCostUseCase } from "../domain/use-cases/get-inventory-cost";
import { inventoryValueRepository } from "./inventory-value-repository";

export const getBankOverviewUseCase = new GetBankOverviewUseCase(
	new BankLedgerAdapter(getTransactionsUseCase),
);
export const getInventoryCostUseCase = new GetInventoryCostUseCase(
	inventoryValueRepository,
);
