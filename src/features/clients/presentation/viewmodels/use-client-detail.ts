"use client";

import { useCallback } from "react";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getClientDetailUseCase, registerClientPaymentUseCase } from "../../di/client-use-cases";
import type { ClientPaymentInput } from "../../domain/models/client-payment-input";

/** Datos del cliente con su estado de cuenta; recarga solos tras registrar un abono. */
export function useClientDetail(clientId: string | null | undefined) {
	const load = useCallback(
		async () => ({
			requestedId: clientId,
			detail: clientId ? await getClientDetailUseCase.execute(clientId) : undefined,
		}),
		[clientId],
	);
	const { data, error, isLoading, reload, retry } = useRemoteData(load, "No se pudo cargar el cliente.");

	/** Lanza el error de la API (p. ej. un abono mayor al saldo) para que el formulario lo muestre. */
	const registerPayment = async (input: ClientPaymentInput) => {
		await registerClientPaymentUseCase.execute(input);
		await reload();
		notifyDataChanged();
	};

		// Mientras llega la respuesta del id nuevo, la anterior no debe pintarse como "no encontrado".
	const isCurrent = data?.requestedId === clientId;

	return { detail: isCurrent ? data?.detail : undefined, error, isLoading: isLoading || !isCurrent, retry, registerPayment };
}
