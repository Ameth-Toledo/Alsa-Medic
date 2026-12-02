"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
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
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadCredits,
		"No se pudieron cargar los créditos.",
	);

	const createCredit = (form: CreditForm) => {
		createCreditUseCase.execute(form);
		reload();
		notifyDataChanged();
	};

	const registerPayment = (creditId: string, form: CreditPaymentForm) => {
		registerCreditPaymentUseCase.execute(creditId, form);
		reload();
		notifyDataChanged();
	};

	const removeCredit = (creditId: string) => {
		deleteCreditUseCase.execute(creditId);
		reload();
		notifyDataChanged();
	};

	return {
		data,
		error,
		isLoading,
		retry,
		createCredit,
		registerPayment,
		removeCredit,
	};
}
