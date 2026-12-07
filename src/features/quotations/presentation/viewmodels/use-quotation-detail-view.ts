"use client";

import { useState } from "react";
import { ApiError, getErrorMessage } from "../../../../core/http/api-error";
import { getSaleHref } from "../../../../core/lib/routes";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import { getQuotationTotals } from "../../domain/get-quotation-totals";
import { getQuotationValidUntil } from "../../domain/get-quotation-valid-until";
import { quotationStatuses, type QuotationStatus } from "../../domain/models/quotation-status";
import { QuotationConversionError } from "../../domain/use-cases/convert-quotation-to-sale";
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
	const [convertError, setConvertError] = useState<string | null>(null);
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
		// "Convertida en venta" solo se marca al convertir, no a mano.
		statusOptions: quotationStatuses.filter(
			(status) => status !== "Convertida en venta" || quotation.status === status,
		),
		canConvert: quotation.status === "Aceptada",
		convertError,
		modal,
		openEdit: () => setModal("edit"),
		askDelete: () => setModal("delete"),
		openConvert: () => {
			setConvertError(null);
			setModal("convert");
		},
		closeModal: () => setModal(null),
		confirmConvert: async () => {
			try {
				await detail.convertToSale(quotation);
			} catch (error) {
				setConvertError(
					error instanceof QuotationConversionError || error instanceof ApiError
						? error.message
						: "No se pudo convertir la cotización. Inténtalo de nuevo.",
				);
			}
			setModal(null);
		},
		printQuotation: () => printQuotation(quotation),
		printStatement: async () => {
			printClientStatement(await detail.getClientStatement(quotation.clientName, quotation.clientId));
		},
		changeStatus: async (status: QuotationStatus) => {
			try {
				await detail.changeStatus(quotation, status);
			} catch (error) {
				setConvertError(getErrorMessage(error, "No se pudo cambiar el estado. Inténtalo de nuevo."));
			}
		},
		saveQuotation: detail.saveQuotation,
		confirmDelete: async () => {
			await detail.deleteQuotation(quotation);
			window.location.assign("/cotizaciones");
		},
	};
}
