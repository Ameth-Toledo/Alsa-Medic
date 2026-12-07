"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { parseAmount } from "../../../../core/lib/text";
import { calculateCredit } from "../../domain/calculate-credit";
import type { CreditForm } from "../../domain/models/credit-form";
import type { CreditFormErrors } from "../../domain/models/credit-form-errors";
import { validateCredit } from "../../domain/validate-credit";
import type { CreditFormOptions } from "../models/credit-form-options";

function initialForm(): CreditForm {
	return {
		creditor: "",
		calculationMethod: "rate",
		amount: "",
		annualRate: "0",
		fixedTotal: "",
		termMonths: "12",
		date: toIsoDate(new Date()),
		notes: "",
	};
}

function validNumber(value: string) {
	const number = parseAmount(value);
	return Number.isFinite(number) ? number : 0;
}

export function useCreditForm({ onClose, onSave }: CreditFormOptions) {
	const [form, setForm] = useState<CreditForm>(initialForm);
	const [errors, setErrors] = useState<CreditFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	const calculation = useMemo(() => {
		const term = validNumber(form.termMonths);

		return calculateCredit(
			validNumber(form.amount),
			form.calculationMethod,
			validNumber(form.annualRate),
			validNumber(form.fixedTotal),
			Number.isInteger(term) ? term : 0,
		);
	}, [
		form.amount,
		form.annualRate,
		form.calculationMethod,
		form.fixedTotal,
		form.termMonths,
	]);

	const update = (patch: Partial<CreditForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async (event?: FormEvent<HTMLFormElement>) => {
		event?.preventDefault();
		if (savingRef.current) return;

		const nextErrors = validateCredit(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo registrar el crédito. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return { form, errors, saveError, isSaving, calculation, update, submit };
}
