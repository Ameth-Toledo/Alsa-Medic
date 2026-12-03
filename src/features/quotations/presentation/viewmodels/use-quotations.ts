"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import { getQuotationsUseCase, saveQuotationUseCase } from "../../di/quotation-use-cases";
import type { Quotation } from "../../domain/models/quotation";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";

function loadQuotations() {
	return getQuotationsUseCase.execute();
}

/** Datos de Cotizaciones: carga y guardado. */
export function useQuotations() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadQuotations,
		"No se pudieron cargar las cotizaciones.",
	);

	const saveQuotation = (input: SaveQuotationInput, current?: Quotation) => {
		saveQuotationUseCase.execute(input, current);
		reload();
		notifyDataChanged();
	};

	return { quotations: data, error, isLoading, retry, saveQuotation };
}
