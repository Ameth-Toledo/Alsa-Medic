"use client";

import { useMemo, useState } from "react";
import type { Credit } from "../../domain/models/credit";
import type { CreditPaymentForm } from "../../domain/models/credit-payment-form";
import { formatRate } from "../lib/format-rate";
import type { CreditModalState } from "../models/credit-modal-state";
import type { CreditRow } from "../models/credit-row";
import { useCredits } from "./use-credits";

const initialState: CreditModalState = {
	isCreateOpen: false,
	paymentCredit: null,
	deleteCredit: null,
};

export function useCreditsView() {
	const {
		data,
		error,
		isLoading,
		retry,
		createCredit,
		registerPayment,
		removeCredit,
	} = useCredits();
	const [modal, setModal] = useState<CreditModalState>(initialState);

	const rows = useMemo<CreditRow[]>(
		() =>
			data
				? data.credits.map((credit) => ({
						credit,
						figures: data.figures[credit.id],
						rateLabel: formatRate(credit.annualRate),
						isFixed: credit.calculationMethod === "fixed",
						termLabel: `${credit.termMonths} m`,
					}))
				: [],
		[data],
	);

	const savePayment = (form: CreditPaymentForm, credit: Credit) => registerPayment(credit.id, form);

	const confirmDelete = async () => {
		if (!modal.deleteCredit) return;
		await removeCredit(modal.deleteCredit.id);
		setModal((current) => ({ ...current, deleteCredit: null }));
	};

	return {
		summary: data?.summary,
		error,
		isLoading,
		retry,
		rows,
		modal,
		hasCredits: (data?.credits.length ?? 0) > 0,
		createCredit,
		savePayment,
		openCreate: () =>
			setModal((current) => ({ ...current, isCreateOpen: true })),
		closeCreate: () =>
			setModal((current) => ({ ...current, isCreateOpen: false })),
		openPayment: (credit: Credit) =>
			setModal((current) => ({ ...current, paymentCredit: credit })),
		closePayment: () =>
			setModal((current) => ({ ...current, paymentCredit: null })),
		openDelete: (credit: Credit) =>
			setModal((current) => ({ ...current, deleteCredit: credit })),
		closeDelete: () =>
			setModal((current) => ({ ...current, deleteCredit: null })),
		confirmDelete,
	};
}
