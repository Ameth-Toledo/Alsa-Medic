"use client";

import Drawer from "@/shared/components/ui/drawer";
import { formatAmount } from "@/core/lib/format-amount";
import { Info } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { SaleProject } from "../../domain/models/sale-project";
import type { SalePayment } from "../../domain/models/sale-payment";
import type { SalePaymentSubmission } from "../models/sale-payment-submission";
import type { Sale } from "../../domain/models/sale";
import {
	salePaymentMethods,
	type SalePaymentMethod,
} from "../../domain/models/sale-payment-method";
import { getSaleBalance, roundMoney } from "../../domain/sale-status-rules";
import type { RegisterPaymentResult } from "../models/register-payment-result";
import { cardStyles } from "../../../../shared/components/kit/styles";

interface RegisterPaymentModalProps {
	open: boolean;
	sale: Sale | undefined;
	/** Abono a corregir; sin él, el formulario registra uno nuevo. */
	payment?: SalePayment;
	projects: SaleProject[];
	onClose: () => void;
	onApply: (input: SalePaymentSubmission) => Promise<RegisterPaymentResult>;
}

interface PaymentErrors {
	amount?: string;
	date?: string;
	method?: string;
}

const inputClass =
	"h-9 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";
const errorClass = "mt-1 text-xs text-red-600 dark:text-red-400";

export default function RegisterPaymentModal({
	open,
	sale,
	payment,
	projects,
	onClose,
	onApply,
}: RegisterPaymentModalProps) {
	const [amount, setAmount] = useState("");
	const [date, setDate] = useState("");
	const [method, setMethod] = useState<SalePaymentMethod>("Efectivo");
	const [reference, setReference] = useState("");
	const [note, setNote] = useState("");
	const [projectId, setProjectId] = useState("");
	const [errors, setErrors] = useState<PaymentErrors>({});
	const [submitError, setSubmitError] = useState("");
	const [isSaving, setIsSaving] = useState(false);

	// Al corregir un abono, su monto actual vuelve a quedar disponible.
	const balance = sale ? roundMoney(getSaleBalance(sale) + (payment?.amount ?? 0)) : 0;

	useEffect(() => {
		if (!open || !sale) return;

		setAmount(String(payment?.amount ?? getSaleBalance(sale)));
		setDate(payment?.date ?? new Date().toISOString().slice(0, 10));
		setMethod(payment?.method ?? "Efectivo");
		setReference(payment?.reference ?? "");
		setNote(payment?.note ?? "");
		setProjectId(payment ? (payment.projectId ?? "") : (sale.projectId ?? ""));
		setErrors({});
		setSubmitError("");
		setIsSaving(false);
	}, [open, sale, payment]);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!sale || isSaving) return;

		const nextErrors: PaymentErrors = {};
		const value = roundMoney(Number(amount));
		if (!Number.isFinite(value) || value <= 0) {
			nextErrors.amount = "El monto debe ser mayor a 0";
		} else if (value > balance) {
			nextErrors.amount = "No puede ser mayor al saldo pendiente";
		}
		if (!date) nextErrors.date = "Selecciona una fecha";
		if (!method) nextErrors.method = "Selecciona un método de pago";

		setErrors(nextErrors);
		setSubmitError("");
		if (Object.keys(nextErrors).length > 0) return;

		setIsSaving(true);
		try {
			const result = await onApply({
				folio: sale.folio,
				amount: value,
				date,
				method,
				reference,
				note,
				projectId: projectId || undefined,
				paymentId: payment?.id,
			});
			if (!result.ok) {
				setSubmitError(result.error ?? "No se pudo registrar el abono.");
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
			id="register-payment-panel"
			title={payment ? "Editar abono" : "Registrar abono"}
			subtitle={sale ? `${sale.folio} · ${payment ? "disponible" : "saldo"} ${formatAmount(balance)}` : undefined}
			onClose={onClose}
			onSubmit={handleSubmit}
			initialFocus="#payment-amount"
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
						{isSaving ? (payment ? "Guardando…" : "Aplicando…") : payment ? "✓ Guardar cambios" : "✓ Aplicar abono"}
					</button>
				</>
			}
		>
			<div className="space-y-4">
				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-1">
						<label htmlFor="payment-amount" className="text-xs text-muted-foreground">
							Monto del abono ($) *
						</label>
						<input
							id="payment-amount"
							type="number"
							min="0.01"
							step="0.01"
							max={balance}
							value={amount}
							onChange={(event) => setAmount(event.target.value)}
							aria-invalid={Boolean(errors.amount)}
							aria-describedby={errors.amount ? "payment-amount-error" : undefined}
							aria-required="true"
							className={inputClass}
						/>
						{errors.amount && (
							<p id="payment-amount-error" role="alert" className={errorClass}>
								{errors.amount}
							</p>
						)}
					</div>

					<div className="space-y-1">
						<label htmlFor="payment-date" className="text-xs text-muted-foreground">
							Fecha *
						</label>
						<input
							id="payment-date"
							type="date"
							value={date}
							onChange={(event) => setDate(event.target.value)}
							aria-invalid={Boolean(errors.date)}
							aria-describedby={errors.date ? "payment-date-error" : undefined}
							aria-required="true"
							className={inputClass}
						/>
						{errors.date && (
							<p id="payment-date-error" role="alert" className={errorClass}>
								{errors.date}
							</p>
						)}
					</div>

					<div className="space-y-1">
						<label htmlFor="payment-method" className="text-xs text-muted-foreground">
							Método de pago *
						</label>
						<select
							id="payment-method"
							value={method}
							onChange={(event) => setMethod(event.target.value as SalePaymentMethod)}
							aria-invalid={Boolean(errors.method)}
							aria-describedby={errors.method ? "payment-method-error" : undefined}
							aria-required="true"
							className={inputClass}
						>
							{salePaymentMethods.map((item) => (
								<option key={item} value={item}>
									{item}
								</option>
							))}
						</select>
						{errors.method && (
							<p id="payment-method-error" role="alert" className={errorClass}>
								{errors.method}
							</p>
						)}
					</div>

					<div className="space-y-1">
						<label htmlFor="payment-reference" className="text-xs text-muted-foreground">
							Referencia / folio
						</label>
						<input
							id="payment-reference"
							type="text"
							value={reference}
							onChange={(event) => setReference(event.target.value)}
							placeholder="Opcional"
							className={inputClass}
						/>
					</div>
				</div>

				<div className="space-y-1">
					<label htmlFor="payment-project" className="text-xs text-muted-foreground">
						Proyecto
					</label>
					<select
						id="payment-project"
						value={projectId}
						onChange={(event) => setProjectId(event.target.value)}
						className={inputClass}
					>
						<option value="">
							{payment || !sale?.projectId ? "— Sin proyecto —" : "Proyecto de la venta"}
						</option>
						{projects.map((item) => (
							<option key={item.id} value={item.id}>
								{item.name}
							</option>
						))}
					</select>
				</div>

				<div className="space-y-1">
					<label htmlFor="payment-note" className="text-xs text-muted-foreground">
						Nota
					</label>
					<textarea
						id="payment-note"
						value={note}
						onChange={(event) => setNote(event.target.value)}
						placeholder="Opcional"
						rows={2}
						className={`${inputClass} h-auto py-2`}
					/>
				</div>

				<div className={`${cardStyles.note} flex gap-2 leading-5`}>
					<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
					<p>
						{payment ? (
							<>
								Al guardar se actualiza su <strong>ingreso</strong> en Ingresos y Egresos y el saldo de
								la venta y del cliente.
							</>
						) : (
							<>
								El abono se registrará como <strong>ingreso</strong> en Ingresos y Egresos y
								reducirá el saldo de la venta y del cliente.
							</>
						)}
					</p>
				</div>

				{submitError && (
					<p role="alert" className={errorClass}>
						{submitError}
					</p>
				)}
			</div>
		</Drawer>
	);
}
