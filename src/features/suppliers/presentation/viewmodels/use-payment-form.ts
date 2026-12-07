"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import type { PaymentForm } from "../../domain/models/payment-form";
import { validatePayment } from "../../domain/validate-payment";
import type { PaymentFormOptions } from "../models/payment-form-options";

/** Estado del formulario de pago: monto, método, validación y guardado. */
export function usePaymentForm({ balance, onClose, onSave }: PaymentFormOptions) {
	const [form, setForm] = useState<PaymentForm>(() => ({
		date: toIsoDate(new Date()),
		amount: String(balance),
		method: "Transferencia",
		reference: "",
	}));
	const [errors, setErrors] = useState<ReturnType<typeof validatePayment>>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	const update = (patch: Partial<PaymentForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async () => {
		if (savingRef.current) return;

		const nextErrors = validatePayment(form, balance);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo registrar el pago. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return { form, errors, saveError, isSaving, update, submit };
}
