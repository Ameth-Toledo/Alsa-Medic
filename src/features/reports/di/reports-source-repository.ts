import { getClientsOverviewUseCase } from "../../clients/di/client-use-cases";
import { creditMovementRepository } from "../../credits/di/credit-movement-repository";
import { inventoryRepository } from "../../inventory/di/inventory-repository";
import { projectRepository } from "../../projects/di/project-repository";
import { getSalesUseCase } from "../../sales/di/sale-use-cases";
import { getSettingsUseCase } from "../../settings/di/settings-use-cases";
import {
	getSuppliersOverviewUseCase,
} from "../../suppliers/di/supplier-use-cases";
import { supplierLedgerRepository } from "../../suppliers/di/supplier-repository";
import { LocalReportsSourceRepository } from "../data/repositories/local-reports-source-repository";
import type { ReportsSourceDependencies } from "../data/models/reports-source-dependencies";
import type { ReportsSourceRepository } from "../domain/repositories/reports-source-repository";

const dependencies: ReportsSourceDependencies = {
	getSales: () => getSalesUseCase.execute(),
	getSupplierPayments: () => supplierLedgerRepository.getPayments(),
	getCreditMovements: () => creditMovementRepository.getMovements(),
	getProjects: () => projectRepository.getProjects(),
	getInventoryProducts: () => inventoryRepository.getProducts(),
	getInventoryMovements: () => inventoryRepository.getMovements(),
	getReceivables: () =>
		getClientsOverviewUseCase.execute().summary.totalReceivable,
	getPayables: () => getSuppliersOverviewUseCase.execute().summary.payable,
	getBusinessName: () => getSettingsUseCase.execute().businessName,
};

export const reportsSourceRepository: ReportsSourceRepository =
	new LocalReportsSourceRepository(dependencies);
