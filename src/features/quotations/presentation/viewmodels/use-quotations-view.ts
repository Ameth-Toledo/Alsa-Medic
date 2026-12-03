"use client";

import { useMemo, useState } from "react";
import { getQuotationHref } from "../../../../core/lib/routes";
import { filterQuotations } from "../../domain/filter-quotations";
import { getQuotationTotals } from "../../domain/get-quotation-totals";
import { getQuotationsSummary } from "../../domain/get-quotations-summary";
import type { Quotation } from "../../domain/models/quotation";
import type { QuotationStatusFilter } from "../../domain/models/quotation-status-filter";
import { downloadQuotationsCsv } from "../lib/download-quotations-csv";
import { printQuotation } from "../lib/print-quotation";
import type { QuotationModalState } from "../models/quotation-modal-state";
import type { QuotationRow } from "../models/quotation-row";
import { useQuotations } from "./use-quotations";

function toRow(quotation: Quotation): QuotationRow {
	return {
		quotation,
		total: getQuotationTotals(quotation.lines, quotation.ivaRate).total,
		conceptCount: quotation.lines.length,
		detailHref: getQuotationHref(quotation.id),
	};
}

/** Estado de la pantalla: búsqueda, pestañas, ventana y filas listas para pintar. */
export function useQuotationsView() {
	const { quotations, error, isLoading, retry, saveQuotation } = useQuotations();
	const [query, setQuery] = useState("");
	const [status, setStatus] = useState<QuotationStatusFilter>("Todas");
	const [modal, setModal] = useState<QuotationModalState>({ open: false });

	const rows = useMemo(
		() => filterQuotations(quotations ?? [], query, status).map(toRow),
		[quotations, query, status],
	);

	return {
		error,
		isLoading,
		retry,
		summary: quotations ? getQuotationsSummary(quotations) : undefined,
		hasQuotations: (quotations?.length ?? 0) > 0,
		rows,
		query,
		status,
		modal,
		search: setQuery,
		changeStatus: setStatus,
		clearFilters: () => {
			setQuery("");
			setStatus("Todas");
		},
		openCreate: () => setModal({ open: true }),
		openEdit: (quotation: Quotation) => setModal({ open: true, quotation }),
		// Se conserva la cotización mientras el panel se desliza al cerrar.
		closeModal: () => setModal((current) => ({ ...current, open: false })),
		saveQuotation,
		printQuotation,
		exportCsv: () => downloadQuotationsCsv(rows),
	};
}
