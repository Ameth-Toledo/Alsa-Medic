"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	deletePaymentUseCase,
	deletePurchaseUseCase,
	deleteSupplierUseCase,
	registerPaymentUseCase,
	registerPurchaseUseCase,
} from "../../di/supplier-ledger-use-cases";
import {
	inventoryRepository,
	supplierLedgerRepository,
} from "../../di/supplier-repository";
import {
	getSuppliersUseCase,
	saveSupplierUseCase,
} from "../../di/supplier-use-cases";
import type { Purchase } from "../../domain/models/purchase";
import type {
	PaymentForm,
	PurchaseForm,
} from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";
import type { SupplierPayment } from "../../domain/models/supplier-payment";

function loadSupplierDetail() {
	return {
		suppliers: getSuppliersUseCase.execute(),
		purchases: supplierLedgerRepository.getPurchases(),
		payments: supplierLedgerRepository.getPayments(),
		products: inventoryRepository.getProducts(),
	};
}

export function useSupplierDetail() {
	const { data, error, isLoading, reload } = useLocalData(
		loadSupplierDetail,
		"No se pudo cargar el proveedor.",
	);

	const run = (action: () => void) => {
		action();
		reload();
	};

	return {
		data,
		error,
		isLoading,
		reload,
		saveSupplier: (form: SupplierForm, current?: Supplier) =>
			run(() => saveSupplierUseCase.execute(form, current)),
		registerPurchase: (supplier: Supplier, form: PurchaseForm) =>
			run(() => registerPurchaseUseCase.execute(supplier, form)),
		registerPayment: (supplier: Supplier, form: PaymentForm) =>
			run(() => registerPaymentUseCase.execute(supplier, form)),
		deletePurchase: (purchase: Purchase) =>
			run(() => deletePurchaseUseCase.execute(purchase)),
		deletePayment: (payment: SupplierPayment) =>
			run(() => deletePaymentUseCase.execute(payment)),
		deleteSupplier: (supplierId: string) => {
			deleteSupplierUseCase.execute(supplierId);
			notifyDataChanged();
		},
	};
}
