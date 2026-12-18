"use client";

import { formatAmount } from "../../../../core/lib/format-amount";
import {
	SelectField,
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import type { CreditPaymentMethod } from "../../domain/models/credit-payment-method";
import { creditPaymentMethods } from "../../domain/models/credit-payment-method";
import type { CreditPaymentModalProps } from "../models/credit-payment-modal-props";
import { useDrawerPresence } from "../../../../shared/hooks/use-drawer-presence";
import { useCreditPaymentForm } from "../viewmodels/use-credit-payment-form";

export default function CreditPaymentModal({
	credit,
	onClose,
	onSave,
}: CreditPaymentModalProps) {
	const { isOpen, handleClose } = useDrawerPresence(onClose);
	const {
		form,
		errors,
		saveError,
		isSaving,
		balance,
		preview,
		update,
		submit,
	} = useCreditPaymentForm({ credit, onClose: handleClose, onSave });

	return (
		<Drawer
			open={isOpen}
			id="credit-payment-panel"
			title="Registrar pago"
			subtitle={`${credit.folio} · ${credit.creditor}`}
			onClose={handleClose}
			onSubmit={submit}
			initialFocus="#credit-payment-amount"
			footer={
				<>
					<button type="button" onClick={handleClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving ? "Registrando…" : "✓ Registrar pago"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<TextField
					wide
					id="credit-payment-amount"
					type="number"
					inputMode="decimal"
					min="0"
					step="0.01"
					label="Monto del pago ($) *"
					placeholder="0.00"
					value={form.amount}
					error={errors.amount}
					onChange={(event) => update({ amount: event.target.value })}
				/>
				<TextField
					type="date"
					label="Fecha del pago *"
					value={form.date}
					error={errors.date}
					onChange={(event) => update({ date: event.target.value })}
				/>
				<SelectField
					label="Método de pago *"
					value={form.method}
					error={errors.method}
					onChange={(event) =>
						update({ method: event.target.value as CreditPaymentMethod })
					}
				>
					{creditPaymentMethods.map((method) => (
						<option key={method}>{method}</option>
					))}
				</SelectField>
				<TextAreaField
					wide
					label="Nota"
					placeholder="Referencia, condiciones del abono…"
					value={form.note}
					onChange={(event) => update({ note: event.target.value })}
				/>
				<div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground @sm:col-span-2">
					Saldo pendiente:{" "}
					<strong className="text-foreground">{formatAmount(balance)}</strong> ·
					Capital:{" "}
					<strong className="text-foreground">
						{formatAmount(preview.principal)}
					</strong>{" "}
					· Interés:{" "}
					<strong className="text-foreground">
						{formatAmount(preview.interest)}
					</strong>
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
