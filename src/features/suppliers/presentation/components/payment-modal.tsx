"use client";

import { useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { formatMoney } from "../../../../core/lib/format-money";
import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { PaymentForm } from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";
import {
	paymentMethods,
	type PaymentMethod,
} from "../../domain/models/supplier-payment";
import { validatePayment } from "../../domain/supplier-rules";

interface PaymentModalProps {
	supplier: Supplier;
	balance: number;
	onClose: () => void;
	onSave: (form: PaymentForm) => void;
}

export default function PaymentModal({
	supplier,
	balance,
	onClose,
	onSave,
}: PaymentModalProps) {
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

	const handleSubmit = () => {
		if (savingRef.current) return;

		const nextErrors = validatePayment(form, balance);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			onSave(form);
			onClose();
		} catch {
			setSaveError("No se pudo registrar el pago. Inténtalo de nuevo.");
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return (
		<Modal
			title="Pago"
			subtitle={supplier.name}
			onClose={onClose}
			onSubmit={handleSubmit}
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving ? "Guardando…" : "✓ Registrar pago"}
					</button>
				</>
			}
		>
			<p className="flex justify-between rounded-lg bg-muted p-3 text-sm font-semibold text-foreground sm:col-span-2">
				<span>Saldo actual</span>
				<span>{formatMoney(balance)}</span>
			</p>
			<TextField
				data-autofocus
				label="Monto ($) *"
				inputMode="decimal"
				value={form.amount}
				error={errors.amount}
				onChange={(event) => update({ amount: event.target.value })}
			/>
			<TextField
				type="date"
				label="Fecha *"
				value={form.date}
				error={errors.date}
				onChange={(event) => update({ date: event.target.value })}
			/>
			<SelectField
				label="Método *"
				value={form.method}
				onChange={(event) =>
					update({ method: event.target.value as PaymentMethod })
				}
			>
				{paymentMethods.map((method) => (
					<option key={method}>{method}</option>
				))}
			</SelectField>
			<TextField
				label="Referencia / nota (opcional)"
				value={form.reference}
				onChange={(event) => update({ reference: event.target.value })}
			/>
			<p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground sm:col-span-2">
				El pago baja el saldo y se registra como egreso en Ingresos y Egresos.
			</p>
			{saveError && (
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{saveError}
				</p>
			)}
		</Modal>
	);
}
