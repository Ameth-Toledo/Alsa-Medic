"use client";

import Drawer from "@/shared/components/ui/drawer";
import { formatAmount } from "@/core/lib/format-amount";
import { Info } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { CreditNoteReason } from "../../domain/models/credit-note-reason";
import type { RegisterCreditNoteInput } from "../../domain/models/register-credit-note-input";
import type { Sale } from "../../domain/models/sale";
import { creditNoteReasons } from "../../domain/models/credit-note-reason";
import { getSaleBalance, roundMoney } from "../../domain/sale-status-rules";
import type { RegisterPaymentResult } from "../models/register-payment-result";
import { cardStyles } from "../../../../shared/components/kit/styles";

interface RegisterCreditNoteModalProps {
	open: boolean;
	sale: Sale | undefined;
	onClose: () => void;
	onApply: (input: RegisterCreditNoteInput) => Promise<RegisterPaymentResult>;
}

interface CreditNoteErrors {
	amount?: string;
	date?: string;
	reason?: string;
}

const inputClass =
	"h-9 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";
const errorClass = "mt-1 text-[10px] text-red-600 dark:text-red-400";

function parseAmountInput(value: string) {
	return roundMoney(Number(value.replace(/\s/g, "").replace(",", ".")));
}

function formatAmountInput(value: number) {
	return value.toFixed(2).replace(".", ",");
}

export default function RegisterCreditNoteModal({
	open,
	sale,
	onClose,
	onApply,
}: RegisterCreditNoteModalProps) {
	const [amount, setAmount] = useState("");
	const [date, setDate] = useState("");
	const [reason, setReason] = useState<CreditNoteReason>("Descuento");
	const [note, setNote] = useState("");
	const [errors, setErrors] = useState<CreditNoteErrors>({});
	const [submitError, setSubmitError] = useState("");
	const [isSaving, setIsSaving] = useState(false);

	const balance = sale ? getSaleBalance(sale) : 0;

	useEffect(() => {
		if (!open || !sale) return;

		setAmount(formatAmountInput(getSaleBalance(sale)));
		setDate(new Date().toISOString().slice(0, 10));
		setReason("Descuento");
		setNote("");
		setErrors({});
		setSubmitError("");
		setIsSaving(false);
	}, [open, sale]);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!sale || isSaving) return;

		const nextErrors: CreditNoteErrors = {};
		const value = parseAmountInput(amount);
		if (!Number.isFinite(value) || value <= 0) {
			nextErrors.amount = "El monto debe ser mayor a 0";
		} else if (value > balance) {
			nextErrors.amount = "No puede ser mayor al saldo pendiente";
		}
		if (!date) nextErrors.date = "Selecciona una fecha";
		if (!reason) nextErrors.reason = "Selecciona un motivo";

		setErrors(nextErrors);
		setSubmitError("");
		if (Object.keys(nextErrors).length > 0) return;

		setIsSaving(true);
		try {
			const result = await onApply({
				folio: sale.folio,
				amount: value,
				date,
				reason,
				note,
			});
			if (!result.ok) {
				setSubmitError(result.error ?? "No se pudo registrar la nota de crédito.");
				return;
			}
			onClose();
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<Drawer
			open={open && Boolean(sale)}
			id="credit-note-panel"
			title="Nota de crédito"
			subtitle={sale ? `${sale.folio} · saldo ${formatAmount(balance)}` : undefined}
			onClose={onClose}
			onSubmit={handleSubmit}
			initialFocus="#credit-note-amount"
			footer={
				<>
					<button
						type="button"
						onClick={onClose}
						className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						Cancelar
					</button>
					<button
						type="submit"
						disabled={isSaving}
						className="rounded-lg bg-[#D5FF66] px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
					>
						{isSaving ? "Aplicando…" : "✓ Aplicar nota"}
					</button>
				</>
			}
		>
			<div className="space-y-4">
				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-1">
						<label htmlFor="credit-note-amount" className="text-xs text-muted-foreground">
							Monto * ($)
						</label>
						<input
							id="credit-note-amount"
							type="text"
							inputMode="decimal"
							value={amount}
							onChange={(event) => setAmount(event.target.value)}
							aria-invalid={Boolean(errors.amount)}
							className={inputClass}
						/>
						{errors.amount && <p className={errorClass}>{errors.amount}</p>}
					</div>

					<div className="space-y-1">
						<label htmlFor="credit-note-date" className="text-xs text-muted-foreground">
							Fecha *
						</label>
						<input
							id="credit-note-date"
							type="date"
							value={date}
							onChange={(event) => setDate(event.target.value)}
							aria-invalid={Boolean(errors.date)}
							className={inputClass}
						/>
						{errors.date && <p className={errorClass}>{errors.date}</p>}
					</div>
				</div>

				<div className="space-y-1">
					<label htmlFor="credit-note-reason" className="text-xs text-muted-foreground">
						Motivo
					</label>
					<select
						id="credit-note-reason"
						value={reason}
						onChange={(event) => setReason(event.target.value as CreditNoteReason)}
						aria-invalid={Boolean(errors.reason)}
						className={inputClass}
					>
						{creditNoteReasons.map((item) => (
							<option key={item} value={item}>
								{item}
							</option>
						))}
					</select>
					{errors.reason && <p className={errorClass}>{errors.reason}</p>}
				</div>

				<div className="space-y-1">
					<label htmlFor="credit-note-detail" className="text-xs text-muted-foreground">
						Nota
					</label>
					<textarea
						id="credit-note-detail"
						value={note}
						onChange={(event) => setNote(event.target.value)}
						placeholder="Detalle del ajuste (opcional)"
						rows={3}
						className={`${inputClass} h-auto py-2`}
					/>
				</div>

				<div className={`${cardStyles.note} flex gap-2 leading-5`}>
					<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
					<p>
						Una nota de crédito reduce la deuda del cliente sin registrarse como ingreso
						(descuento, devolución o ajuste).
					</p>
				</div>

				{submitError && <p className={errorClass}>{submitError}</p>}
			</div>
		</Drawer>
	);
}
