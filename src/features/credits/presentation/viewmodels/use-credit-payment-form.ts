"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { parseAmount } from "../../../../core/lib/text";
import { getCreditFigures } from "../../domain/get-credit-figures";
import type { CreditPaymentForm } from "../../domain/models/credit-payment-form";
import type { CreditPaymentFormErrors } from "../../domain/models/credit-payment-form-errors";
import { splitCreditPayment } from "../../domain/split-credit-payment";
import { validateCreditPayment } from "../../domain/validate-credit-payment";
import type { CreditPaymentFormOptions } from "../models/credit-payment-form-options";

function initialForm({ credit }: CreditPaymentFormOptions): CreditPaymentForm {
	const { balance } = getCreditFigures(credit);

	return {
		amount: Math.min(balance, credit.installment).toFixed(2),
		date: toIsoDate(new Date()),
		method: "Transferencia",
		note: "",
	};
}

export function useCreditPaymentForm(options: CreditPaymentFormOptions) {
	const { credit, onClose, onSave } = options;
	const [form, setForm] = useState<CreditPaymentForm>(() =>
		initialForm(options),
	);
	const [errors, setErrors] = useState<CreditPaymentFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);
	const figures = getCreditFigures(credit);

	const preview = useMemo(() => {
		const amount = parseAmount(form.amount);
		return Number.isFinite(amount) && amount > 0
			? splitCreditPayment(credit, amount)
			: { principal: 0, interest: 0 };
	}, [credit, form.amount]);

	const update = (patch: Partial<CreditPaymentForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async (event?: FormEvent<HTMLFormElement>) => {
		event?.preventDefault();
		if (savingRef.current) return;

		const nextErrors = validateCreditPayment(form, credit);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form, credit);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo registrar el pago. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return {
		form,
		errors,
		saveError,
		isSaving,
		balance: figures.balance,
		preview,
		update,
		submit,
	};
}
