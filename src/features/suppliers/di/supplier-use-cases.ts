import { DeletePaymentUseCase } from "../domain/use-cases/delete-payment";
import { DeletePurchaseUseCase } from "../domain/use-cases/delete-purchase";
import { DeleteSupplierUseCase } from "../domain/use-cases/delete-supplier";
import { GetSupplierDetailUseCase } from "../domain/use-cases/get-supplier-detail";
import { GetSuppliersOverviewUseCase } from "../domain/use-cases/get-suppliers-overview";
import { GetSuppliersUseCase } from "../domain/use-cases/get-suppliers";
import { RegisterPaymentUseCase } from "../domain/use-cases/register-payment";
import { RegisterPurchaseUseCase } from "../domain/use-cases/register-purchase";
import { SaveSupplierUseCase } from "../domain/use-cases/save-supplier";
import { inventoryRepository, supplierLedgerRepository, supplierRepository } from "./supplier-repository";

export const getSuppliersUseCase = new GetSuppliersUseCase(supplierRepository);
export const getSuppliersOverviewUseCase = new GetSuppliersOverviewUseCase(supplierRepository, supplierLedgerRepository);
export const saveSupplierUseCase = new SaveSupplierUseCase(supplierRepository);
export const getSupplierDetailUseCase = new GetSupplierDetailUseCase(
	supplierRepository,
	supplierLedgerRepository,
	inventoryRepository,
);
export const registerPaymentUseCase = new RegisterPaymentUseCase(supplierLedgerRepository);
export const registerPurchaseUseCase = new RegisterPurchaseUseCase(supplierLedgerRepository);
export const deletePurchaseUseCase = new DeletePurchaseUseCase(supplierLedgerRepository);
export const deletePaymentUseCase = new DeletePaymentUseCase(supplierLedgerRepository);
export const deleteSupplierUseCase = new DeleteSupplierUseCase(supplierRepository);
