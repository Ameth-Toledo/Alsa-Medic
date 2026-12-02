"use client";

import { useState } from "react";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import type { SupplierMovement } from "../../domain/models/supplier-movement";
import type { SupplierDetailModalState } from "../models/supplier-detail-modal-state";
import type { SupplierLedgerActions } from "../models/supplier-ledger-actions";
import { useSupplierDetail } from "./use-supplier-detail";

/** Estado de la pantalla: qué proveedor se ve y qué modal está abierta. */
export function useSupplierDetailView(actions: SupplierLedgerActions) {
	const supplierId = useQueryParam("id");
	const supplierDetail = useSupplierDetail(supplierId, actions);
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
		confirmDeleteMovement: (movement: SupplierMovement) => {
			if (movement.canDelete || movement.kind === "payment") {
				if (movement.kind === "purchase") supplierDetail.deletePurchase(movement.record);
				else supplierDetail.deletePayment(movement.record);
			}
			closeModal();
		},
		confirmDeleteSupplier: () => {
			if (!detail) return;
			supplierDetail.deleteSupplier(detail.supplier.id);
			window.location.assign("/proveedores");
		},
	};
}
