"use client";

import { useCallback } from "react";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import {
	changeQuotationStatusUseCase,
	convertQuotationToSaleUseCase,
	deleteQuotationUseCase,
	getQuotationByIdUseCase,
	getQuotationClientStatementUseCase,
	saveQuotationUseCase,
} from "../../di/quotation-use-cases";
import type { Quotation } from "../../domain/models/quotation";
import type { QuotationStatus } from "../../domain/models/quotation-status";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";

/** Datos del detalle: la cotización por id y sus acciones (todas lanzan el error de la API). */
export function useQuotationDetail(id: string | null | undefined) {
	// Mientras `id` es `undefined` (aún no se lee de la URL) la vista sigue en "cargando".
	const load = useCallback(
		async () => ({ quotation: id ? await getQuotationByIdUseCase.execute(id) : undefined }),
		[id],
	);
	const { data, error, isLoading, reload, retry } = useRemoteData(load, "No se pudo cargar la cotización.");

	const afterChange = async () => {
		await reload();
		notifyDataChanged();
	};

	return {
		quotation: data?.quotation,
		error,
		isLoading,
		retry,
		changeStatus: async (quotation: Quotation, status: QuotationStatus) => {
			await changeQuotationStatusUseCase.execute(quotation, status);
			await afterChange();
		},
		saveQuotation: async (input: SaveQuotationInput, current?: Quotation) => {
			await saveQuotationUseCase.execute(input, current);
			await afterChange();
		},
		deleteQuotation: async (quotation: Quotation) => {
			await deleteQuotationUseCase.execute(quotation.id);
			notifyDataChanged();
		},
		convertToSale: async (quotation: Quotation) => {
			await convertQuotationToSaleUseCase.execute(quotation);
			await afterChange();
		},
		getClientStatement: (clientName: string, clientId?: string) =>
			getQuotationClientStatementUseCase.execute(clientName, clientId),
	};
}
