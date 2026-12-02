"use client";

import { useCallback } from "react";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import { getSupplierDetailUseCase, saveSupplierUseCase } from "../../di/supplier-use-cases";
import type { PaymentForm } from "../../domain/models/payment-form";
import type { Purchase } from "../../domain/models/purchase";
import type { PurchaseForm } from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";
import type { SupplierPayment } from "../../domain/models/supplier-payment";
import type { SupplierDetailData } from "../models/supplier-detail-data";
import type { SupplierLedgerActions } from "../models/supplier-ledger-actions";

/** Datos del detalle de un proveedor: carga, compras, pagos y eliminación. */
export function useSupplierDetail(
	supplierId: string | null | undefined,
	actions: SupplierLedgerActions,
) {
	const load = useCallback(
		(): SupplierDetailData => ({
			detail: supplierId ? getSupplierDetailUseCase.execute(supplierId) : undefined,
		}),
		[supplierId],
	);
	const { data, error, isLoading, reload, retry } = useLocalData(
		load,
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
