"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	getSupplierLedgerUseCase,
	getSuppliersUseCase,
	saveSupplierUseCase,
} from "../../di/supplier-use-cases";
import type { PaymentForm } from "../../domain/models/payment-form";
import type { Purchase } from "../../domain/models/purchase";
import type { PurchaseForm } from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";
import type { SupplierPayment } from "../../domain/models/supplier-payment";
import type { SupplierLedgerActions } from "../models/supplier-ledger-actions";

function loadSupplierDetail() {
	return {
		suppliers: getSuppliersUseCase.execute(),
		...getSupplierLedgerUseCase.execute(),
	};
}

export function useSupplierDetail(actions: SupplierLedgerActions) {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadSupplierDetail,
		"No se pudo cargar el proveedor.",
	);

	const run = (action: () => void) => {
		action();
		reload();
		// Bancos, Ingresos y Egresos y el menú leen estos mismos datos.
		notifyDataChanged();
	};

	return {
		data,
		error,
		isLoading,
		retry,
		saveSupplier: (form: SupplierForm, current?: Supplier) =>
			run(() => saveSupplierUseCase.execute(form, current)),
		registerPurchase: (supplier: Supplier, form: PurchaseForm) =>
			run(() => actions.registerPurchase.execute(supplier, form)),
		registerPayment: (supplier: Supplier, form: PaymentForm) =>
			run(() => actions.registerPayment.execute(supplier, form)),
		deletePurchase: (purchase: Purchase) =>
			run(() => actions.deletePurchase.execute(purchase)),
		deletePayment: (payment: SupplierPayment) =>
			run(() => actions.deletePayment.execute(payment)),
		deleteSupplier: (supplierId: string) => {
			actions.deleteSupplier.execute(supplierId);
			notifyDataChanged();
		},
	};
}
