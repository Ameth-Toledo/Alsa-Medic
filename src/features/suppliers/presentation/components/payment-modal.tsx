"use client";

import { formatAmount } from "../../../../core/lib/format-amount";
import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Drawer from "../../../../shared/components/ui/drawer";
import { useDrawerPresence } from "../../../../shared/hooks/use-drawer-presence";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { paymentMethods, type PaymentMethod } from "../../domain/models/payment-method";
import type { PaymentModalProps } from "../models/payment-modal-props";
import { usePaymentForm } from "../viewmodels/use-payment-form";

export default function PaymentModal(props: PaymentModalProps) {
	const { supplier, balance, onClose } = props;
	const { isOpen, handleClose } = useDrawerPresence(onClose);
	const { form, errors, saveError, isSaving, update, submit } = usePaymentForm({ ...props, onClose: handleClose });

	return (
		<Drawer
			open={isOpen}
			id="supplier-payment-panel"
			initialFocus="[data-autofocus]"
			title="Pago"
			subtitle={supplier.name}
			onClose={handleClose}
			onSubmit={(event) => {
				event.preventDefault();
				void submit();
			}}
			footer={
				<>
					<button type="button" onClick={handleClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving ? "Guardando…" : "✓ Registrar pago"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<p className="flex justify-between rounded-lg bg-muted p-3 text-sm font-semibold text-foreground @sm:col-span-2">
					<span>Saldo actual</span>
					<span>{formatAmount(balance)}</span>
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
				<p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground @sm:col-span-2">
					El pago baja el saldo y se registra como egreso en Ingresos y Egresos.
				</p>
				{saveError && (
					<p role="alert" className="text-xs text-red-600 @sm:col-span-2 dark:text-red-400">
						{saveError}
					</p>
				)}
			</div>
		</Drawer>
	);
}
