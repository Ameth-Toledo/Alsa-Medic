"use client";

import { useCallback } from "react";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import {
	deletePaymentUseCase,
	deletePurchaseUseCase,
	deleteSupplierUseCase,
	getSupplierDetailUseCase,
	registerPaymentUseCase,
	registerPurchaseUseCase,
	saveSupplierUseCase,
} from "../../di/supplier-use-cases";
import type { PaymentForm } from "../../domain/models/payment-form";
import type { Purchase } from "../../domain/models/purchase";
import type { PurchaseForm } from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";
import type { SupplierPayment } from "../../domain/models/supplier-payment";
import type { SupplierDetailData } from "../models/supplier-detail-data";

/** Datos del detalle de un proveedor: carga, compras, pagos y eliminación (todas lanzan el error de la API). */
export function useSupplierDetail(supplierId: string | null | undefined) {
	const load = useCallback(
		async (): Promise<SupplierDetailData> => ({
			detail: supplierId ? await getSupplierDetailUseCase.execute(supplierId) : undefined,
		}),
		[supplierId],
	);
	const { data, error, isLoading, reload, retry } = useRemoteData(load, "No se pudo cargar el proveedor.");

	const run = async (action: () => Promise<unknown>) => {
		await action();
		await reload();
		// Bancos, Ingresos y Egresos, Inventario y el menú leen estos mismos datos.
		notifyDataChanged();
	};

	return {
		data,
		error,
		isLoading,
		retry,
		saveSupplier: (form: SupplierForm, current?: Supplier) => run(() => saveSupplierUseCase.execute(form, current)),
		registerPurchase: (supplier: Supplier, form: PurchaseForm) =>
			run(() => registerPurchaseUseCase.execute(supplier, form)),
		registerPayment: (supplier: Supplier, form: PaymentForm) =>
			run(() => registerPaymentUseCase.execute(supplier, form)),
		deletePurchase: (purchase: Purchase) => run(() => deletePurchaseUseCase.execute(purchase)),
		deletePayment: (payment: SupplierPayment) => run(() => deletePaymentUseCase.execute(payment)),
		deleteSupplier: async (id: string) => {
			await deleteSupplierUseCase.execute(id);
			notifyDataChanged();
		},
	};
}
