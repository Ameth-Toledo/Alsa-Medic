"use client";

import { useCallback } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getCreditDetailUseCase, registerCreditPaymentUseCase } from "../../di/credit-use-cases";
import type { Credit } from "../../domain/models/credit";
import type { CreditPaymentForm } from "../../domain/models/credit-payment-form";

/** Detalle de un crédito con su tabla de amortización; recarga solo tras registrar un pago. */
export function useCreditDetail(creditId: string | null | undefined) {
	const load = useCallback(
		async () => ({
			requestedId: creditId,
			detail: creditId ? await getCreditDetailUseCase.execute(creditId, toIsoDate(new Date())) : undefined,
		}),
		[creditId],
	);
	const { data, error, isLoading, reload, retry } = useRemoteData(load, "No se pudo cargar el crédito.");

	/** Lanza el error de la API para que el formulario lo muestre. */
	const registerPayment = async (form: CreditPaymentForm, credit: Credit) => {
		await registerCreditPaymentUseCase.execute(credit.id, form);
		await reload();
		notifyDataChanged();
	};

		// Mientras llega la respuesta del id nuevo, la anterior no debe pintarse como "no encontrado".
	const isCurrent = data?.requestedId === creditId;

	return { detail: isCurrent ? data?.detail : undefined, error, isLoading: isLoading || !isCurrent, retry, registerPayment };
}
