import { GetSupplierDetailUseCase } from "../domain/use-cases/get-supplier-detail";
import { GetSuppliersOverviewUseCase } from "../domain/use-cases/get-suppliers-overview";
import { GetSuppliersUseCase } from "../domain/use-cases/get-suppliers";
import { SaveSupplierUseCase } from "../domain/use-cases/save-supplier";
import {
	inventoryRepository,
	supplierLedgerRepository,
	supplierRepository,
} from "./supplier-repository";

export const getSuppliersUseCase = new GetSuppliersUseCase(supplierRepository);
export const getSuppliersOverviewUseCase = new GetSuppliersOverviewUseCase(
	supplierRepository,
	supplierLedgerRepository,
);
export const saveSupplierUseCase = new SaveSupplierUseCase(supplierRepository);
export const getSupplierDetailUseCase = new GetSupplierDetailUseCase(
	supplierRepository,
	supplierLedgerRepository,
	inventoryRepository,
);
