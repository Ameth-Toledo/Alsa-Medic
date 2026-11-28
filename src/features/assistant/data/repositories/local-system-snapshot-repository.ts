import { inventoryValueRepository } from "../../../bank/di/inventory-value-repository";
import { projectRepository } from "../../../projects/di/project-repository";
import { saleRepository } from "../../../sales/di/sale-repository";
import {
	supplierLedgerRepository,
	supplierRepository,
} from "../../../suppliers/di/supplier-repository";
import { transactionRepository } from "../../../transactions/di/transaction-repository";
import type { SystemSnapshotRepository } from "../../domain/repositories/system-snapshot-repository";

/** Lee los datos en cada pregunta, para responder con lo más reciente. */
export const localSystemSnapshotRepository: SystemSnapshotRepository = {
	getSnapshot: () => ({
		sales: saleRepository.getSales(),
		projects: projectRepository.getProjects(),
		suppliers: supplierRepository.getSuppliers(),
		purchases: supplierLedgerRepository.getPurchases(),
		payments: supplierLedgerRepository.getPayments(),
		transactions: transactionRepository.getTransactions(),
		inventoryCost: inventoryValueRepository.getInventoryCost(),
	}),
};
