"use client";

import { useState } from "react";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import { useClientPaymentProjects } from "./use-client-payment-projects";
import { useClientDetail } from "./use-client-detail";

/** Estado de la pantalla: qué cliente se ve y si el formulario de abono está abierto. */
export function useClientDetailView() {
	const clientId = useQueryParam("id");
	const clientDetail = useClientDetail(clientId);
	const [isPaymentOpen, setIsPaymentOpen] = useState(false);
	const projects = useClientPaymentProjects(isPaymentOpen);
	useBreadcrumb("Clientes", "/clientes", clientDetail.detail?.client.name ?? null);

	return {
		detail: clientDetail.detail,
		error: clientDetail.error,
		isLoading: clientDetail.isLoading || clientId === undefined,
		retry: clientDetail.retry,
		registerPayment: clientDetail.registerPayment,
		isPaymentOpen,
		projects,
		openPayment: () => setIsPaymentOpen(true),
		closePayment: () => setIsPaymentOpen(false),
	};
}
