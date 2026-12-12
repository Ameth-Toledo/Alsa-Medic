"use client";

import { useState } from "react";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import { useCreditDetail } from "./use-credit-detail";

export function useCreditDetailView() {
	const creditId = useQueryParam("id");
	const creditDetail = useCreditDetail(creditId);
	const [isPaymentOpen, setIsPaymentOpen] = useState(false);
	useBreadcrumb("Créditos", "/creditos", creditDetail.detail?.credit.folio ?? null);

	return {
		detail: creditDetail.detail,
		error: creditDetail.error,
		isLoading: creditDetail.isLoading || creditId === undefined,
		retry: creditDetail.retry,
		registerPayment: creditDetail.registerPayment,
		isPaymentOpen,
		openPayment: () => setIsPaymentOpen(true),
		closePayment: () => setIsPaymentOpen(false),
	};
}
