import {
	inventoryRepository,
	supplierLedgerRepository,
	supplierRepository,
} from "../../features/suppliers/di/supplier-repository";
import type { SupplierExpenseGateway } from "../../features/suppliers/domain/repositories/supplier-expense-gateway";
import { DeletePaymentUseCase } from "../../features/suppliers/domain/use-cases/delete-payment";
import { DeletePurchaseUseCase } from "../../features/suppliers/domain/use-cases/delete-purchase";
import { DeleteSupplierUseCase } from "../../features/suppliers/domain/use-cases/delete-supplier";
import { RegisterPaymentUseCase } from "../../features/suppliers/domain/use-cases/register-payment";
import { RegisterPurchaseUseCase } from "../../features/suppliers/domain/use-cases/register-purchase";
import {
	registerAutomaticExpenseUseCase,
	removeAutomaticTransactionUseCase,
} from "../../features/transactions/di/transaction-use-cases";

/** Conecta el puerto de Proveedores con los servicios de Movimientos. */
const expenses: SupplierExpenseGateway = {
	registerExpense: (expense) =>
		registerAutomaticExpenseUseCase.execute({
			...expense,
			category: "Pago a proveedor",
		}).id,
	removeExpense: (id) => removeAutomaticTransactionUseCase.execute(id),
};

const registerPayment = new RegisterPaymentUseCase(supplierLedgerRepository, expenses);

export const supplierLedgerActions = {
	registerPayment,
	registerPurchase: new RegisterPurchaseUseCase(
		supplierLedgerRepository,
		inventoryRepository,
		registerPayment,
	),
	deletePurchase: new DeletePurchaseUseCase(supplierLedgerRepository),
	deletePayment: new DeletePaymentUseCase(supplierLedgerRepository, expenses),
	deleteSupplier: new DeleteSupplierUseCase(supplierRepository, supplierLedgerRepository),
};
