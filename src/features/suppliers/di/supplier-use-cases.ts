import { GetSupplierLedgerUseCase } from "../domain/use-cases/get-supplier-ledger";
import { GetSuppliersUseCase } from "../domain/use-cases/get-suppliers";
import { SaveSupplierUseCase } from "../domain/use-cases/save-supplier";
import {
	inventoryRepository,
	supplierLedgerRepository,
	supplierRepository,
} from "./supplier-repository";

export const getSuppliersUseCase = new GetSuppliersUseCase(supplierRepository);
export const saveSupplierUseCase = new SaveSupplierUseCase(supplierRepository);
export const getSupplierLedgerUseCase = new GetSupplierLedgerUseCase(
	supplierLedgerRepository,
	inventoryRepository,
);
