import { transactionRepository } from "../../transactions/di/transaction-repository";
import {
	DeletePaymentUseCase,
	DeletePurchaseUseCase,
	DeleteSupplierUseCase,
} from "../domain/use-cases/delete-supplier-records";
import { RegisterPaymentUseCase } from "../domain/use-cases/register-payment";
import { RegisterPurchaseUseCase } from "../domain/use-cases/register-purchase";
import {
	inventoryRepository,
	supplierLedgerRepository,
	supplierRepository,
} from "./supplier-repository";

export const registerPaymentUseCase = new RegisterPaymentUseCase(
	supplierLedgerRepository,
	transactionRepository,
);
export const registerPurchaseUseCase = new RegisterPurchaseUseCase(
	supplierLedgerRepository,
	inventoryRepository,
	registerPaymentUseCase,
);
export const deletePurchaseUseCase = new DeletePurchaseUseCase(
	supplierLedgerRepository,
);
export const deletePaymentUseCase = new DeletePaymentUseCase(
	supplierLedgerRepository,
	transactionRepository,
);
export const deleteSupplierUseCase = new DeleteSupplierUseCase(
	supplierRepository,
	supplierLedgerRepository,
);
