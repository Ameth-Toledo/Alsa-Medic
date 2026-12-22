"use client";

import { Info } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	SelectField,
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import type { CreditCalculationMethod } from "../../domain/models/credit-calculation-method";
import { creditCalculationOptions } from "../models/credit-calculation-option";
import type { CreditModalProps } from "../models/credit-modal-props";
import { useDrawerPresence } from "../../../../shared/hooks/use-drawer-presence";
import { useCreditForm } from "../viewmodels/use-credit-form";

export default function CreditModal({ onClose, onSave }: CreditModalProps) {
	const { isOpen, handleClose } = useDrawerPresence(onClose);
	const { form, errors, saveError, isSaving, calculation, update, submit } =
		useCreditForm({ onClose: handleClose, onSave });

	return (
		<Drawer
			open={isOpen}
			id="credit-panel"
			title="Nuevo crédito / préstamo"
			subtitle="El dinero recibido entra a Bancos; el saldo queda como pasivo"
			onClose={handleClose}
			onSubmit={submit}
			initialFocus="#credit-creditor"
			footer={
				<>
					<button type="button" onClick={handleClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving ? "Registrando…" : "✓ Registrar crédito"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<TextField
					wide
					id="credit-creditor"
					label="Acreedor (quién te presta) *"
					placeholder="Banco, financiera, socio…"
					value={form.creditor}
					error={errors.creditor}
					onChange={(event) => update({ creditor: event.target.value })}
				/>
				<SelectField
					wide
					label="¿Cómo se calcula lo que debes? *"
					value={form.calculationMethod}
					error={errors.calculationMethod}
					onChange={(event) =>
						update({
							calculationMethod: event.target
								.value as CreditCalculationMethod,
						})
					}
				>
					{creditCalculationOptions.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</SelectField>
				<TextField
					type="number"
					inputMode="decimal"
					min="0"
					step="0.01"
					label="Monto del crédito (lo que recibes) ($) *"
					placeholder="0.00"
					value={form.amount}
					error={errors.amount}
					onChange={(event) => update({ amount: event.target.value })}
				/>
				{form.calculationMethod === "rate" ? (
					<TextField
						type="number"
						inputMode="decimal"
						min="0"
						step="0.01"
						label="Tasa de interés anual (%) *"
						value={form.annualRate}
						error={errors.annualRate}
						onChange={(event) => update({ annualRate: event.target.value })}
					/>
				) : (
					<TextField
						type="number"
						inputMode="decimal"
						min="0"
						step="0.01"
						label="Total a devolver ($) *"
						placeholder="0.00"
						value={form.fixedTotal}
						error={errors.fixedTotal}
						onChange={(event) => update({ fixedTotal: event.target.value })}
					/>
				)}
				<TextField
					type="number"
					inputMode="numeric"
					min="1"
					step="1"
					label="Plazo (meses) *"
					value={form.termMonths}
					error={errors.termMonths}
					onChange={(event) => update({ termMonths: event.target.value })}
				/>
				<TextField
					type="date"
					label="Fecha de disposición *"
					value={form.date}
					error={errors.date}
					onChange={(event) => update({ date: event.target.value })}
				/>
				<TextAreaField
					wide
					label="Notas"
					placeholder="Destino del crédito, garantías, etc."
					value={form.notes}
					onChange={(event) => update({ notes: event.target.value })}
				/>
				<div className="flex gap-3 rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground @sm:col-span-2">
					<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
					<p>
						Cuota mensual:{" "}
						<strong className="text-foreground">
							{formatAmount(calculation.installment)}
						</strong>{" "}
						· Total a pagar:{" "}
						<strong className="text-foreground">
							{formatAmount(calculation.totalToPay)}
						</strong>{" "}
						· Interés:{" "}
						<strong className="text-foreground">
							{formatAmount(calculation.totalInterest)}
						</strong>
						. Se registra un ingreso por el monto recibido (entra a Bancos) y
						un pasivo (crédito por pagar) por ese importe.
					</p>
				</div>
				{saveError && (
					<p
						role="alert"
						className="text-xs text-red-600 @sm:col-span-2 dark:text-red-400"
					>
						{saveError}
					</p>
				)}
			</div>
		</Drawer>
	);
}
