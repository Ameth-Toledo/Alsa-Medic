"use client";

import Drawer from "@/shared/components/ui/drawer";
import { formatAmount } from "@/core/lib/format-amount";
import { Info } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { RegisterSalePaymentInput } from "../../domain/models/register-sale-payment-input";
import type { Sale } from "../../domain/models/sale";
import {
	salePaymentMethods,
	type SalePaymentMethod,
} from "../../domain/models/sale-payment-method";
import { getSaleBalance, roundMoney } from "../../domain/sale-status-rules";
import type { RegisterPaymentResult } from "../models/register-payment-result";

interface RegisterPaymentModalProps {
	open: boolean;
	sale: Sale | undefined;
	onClose: () => void;
	onApply: (input: RegisterSalePaymentInput) => Promise<RegisterPaymentResult>;
}

interface PaymentErrors {
	amount?: string;
	date?: string;
	method?: string;
}

const inputClass =
	"h-9 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";
const errorClass = "mt-1 text-[10px] text-red-600 dark:text-red-400";

export default function RegisterPaymentModal({
	open,
	sale,
	onClose,
	onApply,
}: RegisterPaymentModalProps) {
	const [amount, setAmount] = useState("");
	const [date, setDate] = useState("");
	const [method, setMethod] = useState<SalePaymentMethod>("Efectivo");
	const [reference, setReference] = useState("");
	const [note, setNote] = useState("");
	const [errors, setErrors] = useState<PaymentErrors>({});
	const [submitError, setSubmitError] = useState("");
	const [isSaving, setIsSaving] = useState(false);

	const balance = sale ? getSaleBalance(sale) : 0;

	useEffect(() => {
		if (!open || !sale) return;

		setAmount(String(getSaleBalance(sale)));
		setDate(new Date().toISOString().slice(0, 10));
		setMethod("Efectivo");
		setReference("");
		setNote("");
		setErrors({});
		setSubmitError("");
		setIsSaving(false);
	}, [open, sale]);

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
			title="Registrar abono"
			subtitle={sale ? `${sale.folio} · saldo ${formatAmount(balance)}` : undefined}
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
						{isSaving ? "Aplicando…" : "✓ Aplicar abono"}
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
							className={inputClass}
						/>
						{errors.amount && <p className={errorClass}>{errors.amount}</p>}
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
							className={inputClass}
						/>
						{errors.date && <p className={errorClass}>{errors.date}</p>}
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
							className={inputClass}
						>
							{salePaymentMethods.map((item) => (
								<option key={item} value={item}>
									{item}
								</option>
							))}
						</select>
						{errors.method && <p className={errorClass}>{errors.method}</p>}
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

				<div className="flex gap-2 rounded-lg bg-muted/40 p-3 text-[11px] leading-5 text-muted-foreground">
					<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
					<p>
						El abono se registrará como <strong>ingreso</strong> en Ingresos y Egresos y
						reducirá el saldo de la venta y del cliente.
					</p>
				</div>

				{submitError && <p className={errorClass}>{submitError}</p>}
			</div>
		</Drawer>
	);
}
