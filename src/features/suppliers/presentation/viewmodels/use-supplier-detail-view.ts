"use client";

import { useState } from "react";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import type { SupplierMovement } from "../../domain/models/supplier-movement";
import type { SupplierDetailModalState } from "../models/supplier-detail-modal-state";
import { useSupplierDetail } from "./use-supplier-detail";

/** Estado de la pantalla: qué proveedor se ve y qué modal está abierta. */
export function useSupplierDetailView() {
	const supplierId = useQueryParam("id");
	const supplierDetail = useSupplierDetail(supplierId);
	const [modal, setModal] = useState<SupplierDetailModalState>(null);
	const detail = supplierDetail.data?.detail;
	useBreadcrumb("Proveedores", "/proveedores", detail?.supplier.name ?? null);

	const closeModal = () => setModal(null);

	return {
		detail,
		error: supplierDetail.error,
		isLoading: supplierDetail.isLoading || supplierId === undefined,
		retry: supplierDetail.retry,
		saveSupplier: supplierDetail.saveSupplier,
		registerPurchase: supplierDetail.registerPurchase,
		registerPayment: supplierDetail.registerPayment,
		modal,
		openModal: setModal,
		closeModal,
		askDeleteMovement: (movement: SupplierMovement) =>
			setModal({ kind: "delete-movement", movement }),
		/** Lanza el error de la API (p. ej. un pago que dejaría la compra sin cubrir) para que el diálogo lo muestre. */
		confirmDeleteMovement: async (movement: SupplierMovement) => {
			if (movement.kind === "purchase") await supplierDetail.deletePurchase(movement.record);
			else await supplierDetail.deletePayment(movement.record);
			closeModal();
		},
		confirmDeleteSupplier: async () => {
			if (!detail) return;
			await supplierDetail.deleteSupplier(detail.supplier.id);
			window.location.assign("/proveedores");
		},
	};
}
