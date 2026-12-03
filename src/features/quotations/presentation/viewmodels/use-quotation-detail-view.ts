"use client";

import { useState } from "react";
import { getSaleHref } from "../../../../core/lib/routes";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import { getQuotationTotals } from "../../domain/get-quotation-totals";
import { getQuotationValidUntil } from "../../domain/get-quotation-valid-until";
import { quotationStatuses, type QuotationStatus } from "../../domain/models/quotation-status";
import { formatQuotationDate, formatQuotationLongDate } from "../format-quotation-date";
import { printClientStatement } from "../lib/print-client-statement";
import { printQuotation } from "../lib/print-quotation";
import type { QuotationDetailModal } from "../models/quotation-detail-modal";
import type { QuotationSummaryItem } from "../models/quotation-summary-item";
import { useQuotationDetail } from "./use-quotation-detail";

/** Estado de la pantalla de detalle: valores listos para pintar y acciones. */
export function useQuotationDetailView() {
	const id = useQueryParam("id");
	const detail = useQuotationDetail(id);
	const [modal, setModal] = useState<QuotationDetailModal>(null);
	const { quotation } = detail;
	useBreadcrumb("Cotizaciones", "/cotizaciones", quotation?.folio ?? null);

	if (!quotation) {
		return {
			isLoading: detail.isLoading || id === undefined,
			error: detail.error,
			retry: detail.retry,
			quotation: undefined,
		} as const;
	}

	const totals = getQuotationTotals(quotation.lines, quotation.ivaRate);
	const validUntil = getQuotationValidUntil(quotation.date, quotation.validityDays);
	const summary: QuotationSummaryItem[] = [
		{ label: "Folio", value: quotation.folio },
		{ label: "Fecha", value: formatQuotationDate(quotation.date) },
		{ label: "Vigencia", value: `${quotation.validityDays} días` },
		{ label: "Vigente hasta", value: formatQuotationDate(validUntil) },
		{ label: "Conceptos", value: String(quotation.lines.length) },
		{ label: "Cliente", value: quotation.clientName },
	];

	return {
		isLoading: false,
		error: detail.error,
		retry: detail.retry,
		quotation,
		totals,
		summary,
		subtitle: `Cotización para ${quotation.clientName} · ${formatQuotationLongDate(quotation.date)}`,
		validUntilLabel: `Vigente hasta ${formatQuotationDate(validUntil)}`,
		isConverted: quotation.status === "Convertida en venta",
		saleHref: quotation.saleFolio ? getSaleHref(quotation.saleFolio) : undefined,
		statusOptions: quotationStatuses,
		modal,
		openEdit: () => setModal("edit"),
		askDelete: () => setModal("delete"),
		closeModal: () => setModal(null),
		printQuotation: () => printQuotation(quotation),
		printStatement: () =>
			printClientStatement(detail.getClientStatement(quotation.clientName)),
		changeStatus: (status: QuotationStatus) => detail.changeStatus(quotation, status),
		saveQuotation: detail.saveQuotation,
		confirmDelete: () => {
			detail.deleteQuotation(quotation);
			window.location.assign("/cotizaciones");
		},
	};
}
