"use client";

import { useEffect, useState } from "react";
import {
	deleteSaleUseCase,
	getSaleByFolioUseCase,
	getSalesUseCase,
	registerCreditNoteUseCase,
	registerSalePaymentUseCase,
} from "../../di/sale-use-cases";
import type { RegisterCreditNoteInput } from "../../domain/models/register-credit-note-input";
import type { RegisterSalePaymentInput } from "../../domain/models/register-sale-payment-input";
import type { Sale } from "../../domain/models/sale";
import type { RegisterPaymentResult } from "../models/register-payment-result";

export function useSaleDetail(folio: string = "") {
	const [resolvedFolio, setResolvedFolio] = useState<string | null>(folio || null);
	const [sale, setSale] = useState<Sale | undefined>();
	const [sales, setSales] = useState<Sale[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [revision, setRevision] = useState(0);

	useEffect(() => {
		if (folio) {
			setResolvedFolio(folio);
			return;
		}
		setResolvedFolio(new URLSearchParams(window.location.search).get("folio") ?? "");
	}, [folio]);

	useEffect(() => {
		if (resolvedFolio === null) return;
		try {
			setSale(resolvedFolio ? getSaleByFolioUseCase.execute(resolvedFolio) : undefined);
			setSales(getSalesUseCase.execute());
			setError(null);
		} catch {
			setError("No se pudo cargar la venta.");
		} finally {
			setIsLoading(false);
		}
	}, [resolvedFolio, revision]);

	const registerPayment = (input: RegisterSalePaymentInput): RegisterPaymentResult => {
		try {
			registerSalePaymentUseCase.execute(input);
			setRevision((value) => value + 1);
			return { ok: true };
		} catch (caught) {
			return {
				ok: false,
				error: caught instanceof Error ? caught.message : "No se pudo registrar el abono.",
			};
		}
	};

	const registerCreditNote = (input: RegisterCreditNoteInput): RegisterPaymentResult => {
		try {
			registerCreditNoteUseCase.execute(input);
			setRevision((value) => value + 1);
			return { ok: true };
		} catch (caught) {
			return {
				ok: false,
				error: caught instanceof Error ? caught.message : "No se pudo registrar la nota de crédito.",
			};
		}
	};

	const deleteSale = (): RegisterPaymentResult => {
		try {
			deleteSaleUseCase.execute(resolvedFolio ?? "");
			return { ok: true };
		} catch (caught) {
			return {
				ok: false,
				error: caught instanceof Error ? caught.message : "No se pudo eliminar la venta.",
			};
		}
	};

	const retry = () => setRevision((value) => value + 1);

	return {
		folio: resolvedFolio ?? "",
		sale,
		sales,
		isLoading,
		error,
		notFound: !isLoading && !error && !sale,
		registerPayment,
		registerCreditNote,
		deleteSale,
		retry,
	};
}
