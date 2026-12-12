"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import { toIsoDate } from "../../../../core/lib/format-date";
import { roundMoney } from "../../../../core/lib/round-money";
import { salePaymentMethods } from "../../../sales/domain/models/sale-payment-method";
import type { ClientPaymentErrors } from "../models/client-payment-errors";
import type { ClientPaymentModalProps } from "../models/client-payment-modal-props";

/** Formulario de abono de un cliente: elige la venta (la más antigua por defecto) y el monto. */
export function useClientPaymentForm({ open, sales, onClose, onApply }: ClientPaymentModalProps) {
	const [saleFolio, setSaleFolio] = useState("");
	const [amount, setAmount] = useState("");
	const [date, setDate] = useState("");
	const [method, setMethod] = useState<string>(salePaymentMethods[0]);
	const [reference, setReference] = useState("");
	const [projectId, setProjectId] = useState("");
	const [errors, setErrors] = useState<ClientPaymentErrors>({});
	const [submitError, setSubmitError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	const selected = sales.find((sale) => sale.folio === saleFolio);
	const balance = selected?.balance ?? 0;

	useEffect(() => {
		if (!open) return;

		const first = sales[0];
		setSaleFolio(first?.folio ?? "");
		setAmount(first ? String(first.balance) : "");
		setDate(toIsoDate(new Date()));
		setMethod(salePaymentMethods[0]);
		setReference("");
		setProjectId("");
		setErrors({});
		setSubmitError("");
		setIsSaving(false);
		// Solo se reinicia al abrir; recargar las ventas de fondo no debe borrar lo escrito.
	}, [open]);

	const chooseSale = (folio: string) => {
		setSaleFolio(folio);
		const next = sales.find((sale) => sale.folio === folio);
		if (next) setAmount(String(next.balance));
	};

	const submit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (savingRef.current) return;

		const value = roundMoney(Number(amount));
		const nextErrors: ClientPaymentErrors = {};
		if (!selected) nextErrors.sale = "Elige la venta a abonar";
		if (!Number.isFinite(value) || value <= 0) nextErrors.amount = "El monto debe ser mayor a 0";
		else if (value > balance) nextErrors.amount = "No puede ser mayor al saldo de la venta";
		if (!date) nextErrors.date = "Selecciona una fecha";

		setErrors(nextErrors);
		setSubmitError("");
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onApply({ saleFolio, amount: value, date, method, reference, projectId: projectId || undefined });
			onClose();
		} catch (error) {
			setSubmitError(getErrorMessage(error, "No se pudo registrar el abono."));
		} finally {
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return {
		saleFolio,
		amount,
		date,
		method,
		reference,
		projectId,
		errors,
		submitError,
		isSaving,
		balance,
		setAmount,
		setDate,
		setMethod,
		setReference,
		setProjectId,
		chooseSale,
		submit,
	};
}
