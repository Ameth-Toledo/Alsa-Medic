"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getQuotationsUseCase, saveQuotationUseCase } from "../../di/quotation-use-cases";
import type { Quotation } from "../../domain/models/quotation";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";

function loadQuotations() {
	return getQuotationsUseCase.execute();
}

/** Datos de Cotizaciones: carga y guardado. */
export function useQuotations() {
	const { data, error, isLoading, reload, retry } = useRemoteData(
		loadQuotations,
		"No se pudieron cargar las cotizaciones.",
	);

	/** Lanza el error de la API para que el formulario lo muestre. */
	const saveQuotation = async (input: SaveQuotationInput, current?: Quotation) => {
		await saveQuotationUseCase.execute(input, current);
		await reload();
		notifyDataChanged();
	};

	return { quotations: data, error, isLoading, retry, saveQuotation };
}
