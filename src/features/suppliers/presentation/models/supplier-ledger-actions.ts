import type { DeletePaymentUseCase } from "../../domain/use-cases/delete-payment";
import type { DeletePurchaseUseCase } from "../../domain/use-cases/delete-purchase";
import type { DeleteSupplierUseCase } from "../../domain/use-cases/delete-supplier";
import type { RegisterPaymentUseCase } from "../../domain/use-cases/register-payment";
import type { RegisterPurchaseUseCase } from "../../domain/use-cases/register-purchase";

/** Casos de uso que la app entrega ya conectados. */
export interface SupplierLedgerActions {
	registerPayment: RegisterPaymentUseCase;
	registerPurchase: RegisterPurchaseUseCase;
	deletePurchase: DeletePurchaseUseCase;
	deletePayment: DeletePaymentUseCase;
	deleteSupplier: DeleteSupplierUseCase;
}
