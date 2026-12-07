"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import {
	createCreditUseCase,
	deleteCreditUseCase,
	getCreditsOverviewUseCase,
	registerCreditPaymentUseCase,
} from "../../di/credit-use-cases";
import type { CreditForm } from "../../domain/models/credit-form";
import type { CreditPaymentForm } from "../../domain/models/credit-payment-form";

function loadCredits() {
	return getCreditsOverviewUseCase.execute();
}

export function useCredits() {
	const { data, error, isLoading, reload, retry } = useRemoteData(loadCredits, "No se pudieron cargar los créditos.");

	/** Las tres acciones lanzan el error de la API para que el formulario o el diálogo lo muestren. */
	const refresh = async () => {
		await reload();
		notifyDataChanged();
	};

	const createCredit = async (form: CreditForm) => {
		await createCreditUseCase.execute(form);
		await refresh();
	};

	const registerPayment = async (creditId: string, form: CreditPaymentForm) => {
		await registerCreditPaymentUseCase.execute(creditId, form);
		await refresh();
	};

	const removeCredit = async (creditId: string) => {
		await deleteCreditUseCase.execute(creditId);
		await refresh();
	};

	return { data, error, isLoading, retry, createCredit, registerPayment, removeCredit };
}
