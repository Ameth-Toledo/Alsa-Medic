"use client";

import { useRef, useState } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import { toIsoDate } from "../../../../core/lib/format-date";
import { getCategories } from "../../domain/get-categories";
import { isCreditIncome } from "../../domain/is-credit-income";
import { creditCalculations } from "../../domain/models/credit-calculations";
import { creditIncomeCategory } from "../../domain/models/transaction-categories";
import type { TransactionForm } from "../../domain/models/transaction-form";
import type { TransactionFormErrors } from "../../domain/models/transaction-form-errors";
import type { TransactionType } from "../../domain/models/transaction-type";
import { validateTransaction } from "../../domain/validate-transaction";
import type { TransactionFormOptions } from "../models/transaction-form-options";

/** Estado del formulario: categorías, validación, guardado y errores. */
export function useTransactionForm({
	initialType,
	transaction,
	initialProjectId = "",
	categories: allCategories,
	onClose,
	onSave,
}: TransactionFormOptions) {
	const [form, setForm] = useState<TransactionForm>(() => ({
		type: transaction?.type ?? initialType,
		amount: transaction ? String(transaction.amount) : "",
		date: transaction?.date ?? toIsoDate(new Date()),
		category: transaction?.category ?? getCategories(allCategories, initialType)[0] ?? "",
		projectId: transaction?.projectId ?? initialProjectId,
		concept: transaction?.concept ?? "",
		origin: "normal",
		lender: "",
		calculation: creditCalculations[0],
		annualRate: "0",
		termMonths: "12",
	}));
	const [errors, setErrors] = useState<TransactionFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);
	const isCredit = isCreditIncome(form);

	const update = (patch: Partial<TransactionForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const changeType = (type: TransactionType) => {
		update({ type, category: getCategories(allCategories, type)[0] ?? "", origin: "normal" });
		setErrors({});
	};

	const submit = async () => {
		if (savingRef.current) return;

		const nextErrors = validateTransaction(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo guardar el movimiento. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return {
		form,
		errors,
		saveError,
		isSaving,
		isCredit,
		isEditing: Boolean(transaction),
		noun: form.type === "Ingreso" ? "ingreso" : "egreso",
		category: isCredit ? creditIncomeCategory : form.category,
		categories: isCredit ? [creditIncomeCategory] : getCategories(allCategories, form.type),
		update,
		changeType,
		submit,
	};
}
