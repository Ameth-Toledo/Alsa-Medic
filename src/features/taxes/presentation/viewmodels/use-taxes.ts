"use client";

import { useCallback, useState } from "react";
import type { TaxPeriod } from "../../domain/models/tax-period";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getTaxesOverviewUseCase } from "../../di/tax-use-cases";
import { downloadTaxesCsv } from "../lib/download-taxes-csv";

export function useTaxes() {
	const [period, setPeriod] = useState<TaxPeriod>("historic");
	const loadTaxes = useCallback(
		() => getTaxesOverviewUseCase.execute(period),
		[period],
	);
	const { data, error, isLoading, retry } = useRemoteData(
		loadTaxes,
		"No se pudieron cargar los impuestos.",
	);

	const exportCsv = () => {
		if (!data || data.purchases.length === 0) return;
		downloadTaxesCsv(data.purchases, data.totals);
	};

	return {
		period,
		setPeriod,
		purchases: data?.purchases ?? [],
		totals: data?.totals,
		error,
		isLoading,
		retry,
		exportCsv,
	};
}
