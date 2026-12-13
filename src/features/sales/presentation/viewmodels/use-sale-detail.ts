"use client";

import { useCallback, useEffect, useState } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import {
	deleteSaleUseCase,
	getSaleByFolioUseCase,
	getSalesUseCase,
	registerCreditNoteUseCase,
	registerSalePaymentUseCase,
	updateSalePaymentUseCase,
	updateSaleUseCase,
} from "../../di/sale-use-cases";
import type { CreateSaleInput } from "../../domain/models/create-sale-input";
import type { RegisterCreditNoteInput } from "../../domain/models/register-credit-note-input";
import type { SalePaymentSubmission } from "../models/sale-payment-submission";
import type { RegisterPaymentResult } from "../models/register-payment-result";

export function useSaleDetail(folio: string = "") {
	const [resolvedFolio, setResolvedFolio] = useState<string | null>(folio || null);

	useEffect(() => {
		if (folio) {
			setResolvedFolio(folio);
			return;
		}
		setResolvedFolio(new URLSearchParams(window.location.search).get("folio") ?? "");
	}, [folio]);

	const load = useCallback(async () => {
		if (!resolvedFolio) return { sale: undefined, sales: [] };

		const [sale, sales] = await Promise.all([
			getSaleByFolioUseCase.execute(resolvedFolio),
			getSalesUseCase.execute(),
		]);
		return { sale, sales };
	}, [resolvedFolio]);

	const { data, error, isLoading, reload, retry } = useRemoteData(load, "No se pudo cargar la venta.");
	const ready = resolvedFolio !== null && !isLoading;

	const run = async (action: () => Promise<unknown>, fallback: string): Promise<RegisterPaymentResult> => {
		try {
			await action();
			await reload();
			return { ok: true };
		} catch (caught) {
			return { ok: false, error: getErrorMessage(caught, caught instanceof Error ? caught.message : fallback) };
		}
	};

	return {
		folio: resolvedFolio ?? "",
		sale: data?.sale,
		sales: data?.sales ?? [],
		isLoading: resolvedFolio === null || isLoading,
		error,
		notFound: ready && !error && !data?.sale,
		/** Registra el abono o, con `paymentId`, corrige uno existente. */
		savePayment: ({ paymentId, ...input }: SalePaymentSubmission) =>
			paymentId
				? run(() => updateSalePaymentUseCase.execute({ ...input, paymentId }), "No se pudo guardar el abono.")
				: run(() => registerSalePaymentUseCase.execute(input), "No se pudo registrar el abono."),
		registerCreditNote: (input: RegisterCreditNoteInput) =>
			run(() => registerCreditNoteUseCase.execute(input), "No se pudo registrar la nota de crédito."),
		/** Lanza el error (total menor a lo abonado, sin existencia…) para que el formulario lo muestre. */
		updateSale: async (input: CreateSaleInput) => {
			if (!data?.sale) throw new Error("No se encontró la venta.");
			await updateSaleUseCase.execute(data.sale, input);
			await reload();
		},
		deleteSale: () => run(() => deleteSaleUseCase.execute(resolvedFolio ?? ""), "No se pudo eliminar la venta."),
		retry,
	};
}
