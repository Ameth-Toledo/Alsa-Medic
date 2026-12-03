"use client";

import { useCallback } from "react";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	changeQuotationStatusUseCase,
	deleteQuotationUseCase,
	getQuotationByIdUseCase,
	getQuotationClientStatementUseCase,
	saveQuotationUseCase,
} from "../../di/quotation-use-cases";
import type { Quotation } from "../../domain/models/quotation";
import type { QuotationStatus } from "../../domain/models/quotation-status";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";

/** Datos del detalle: la cotización por id y sus acciones. */
export function useQuotationDetail(id: string | null | undefined) {
	// `null` mientras no se lee el id: useLocalData lo toma como "cargando".
	const load = useCallback(
		() => (id === undefined ? null : { quotation: id ? getQuotationByIdUseCase.execute(id) : undefined }),
		[id],
	);
	const { data, error, isLoading, reload, retry } = useLocalData(
		load,
		"No se pudo cargar la cotización.",
	);

	const afterChange = () => {
		reload();
		notifyDataChanged();
	};

	return {
		quotation: data?.quotation,
		error,
		isLoading,
		retry,
		changeStatus: (quotation: Quotation, status: QuotationStatus) => {
			changeQuotationStatusUseCase.execute(quotation, status);
			afterChange();
		},
		saveQuotation: (input: SaveQuotationInput, current?: Quotation) => {
			saveQuotationUseCase.execute(input, current);
			afterChange();
		},
		deleteQuotation: (quotation: Quotation) => {
			deleteQuotationUseCase.execute(quotation.id);
			notifyDataChanged();
		},
		getClientStatement: (clientName: string) =>
			getQuotationClientStatementUseCase.execute(clientName),
	};
}
