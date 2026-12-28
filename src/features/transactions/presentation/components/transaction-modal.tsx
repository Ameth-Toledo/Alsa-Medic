"use client";

import { Info } from "lucide-react";
import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Drawer from "../../../../shared/components/ui/drawer";
import { useDrawerPresence } from "../../../../shared/hooks/use-drawer-presence";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { creditCalculations } from "../../domain/models/credit-calculations";
import type { IncomeOrigin } from "../../domain/models/income-origin";
import type { TransactionModalProps } from "../models/transaction-modal-props";
import { transactionTypeOptions } from "../models/transaction-type-option";
import { useTransactionForm } from "../viewmodels/use-transaction-form";

export default function TransactionModal(props: TransactionModalProps) {
	const { projects, onClose } = props;
	const { isOpen, handleClose } = useDrawerPresence(onClose);
	const {
		form,
		errors,
		saveError,
		isSaving,
		isCredit,
		isEditing,
		noun,
		category,
		categories,
		update,
		changeType,
		submit,
	} = useTransactionForm({ ...props, onClose: handleClose });

	return (
		<Drawer
			open={isOpen}
			id="transaction-panel"
			initialFocus="[data-autofocus]"
			title={`${isEditing ? "Editar" : "Nuevo"} ${noun}`}
			subtitle={
				form.type === "Ingreso"
					? "Registra una entrada de dinero"
					: "Registra una salida de dinero"
			}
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
						{isSaving ? "Guardando…" : "✓ Guardar"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<div className="@sm:col-span-2">
					<SegmentedControl
						fullWidth
						label="Tipo de movimiento"
						options={transactionTypeOptions}
						value={form.type}
						onChange={changeType}
					/>
				</div>

				<TextField
					data-autofocus
					label="Monto ($) *"
					inputMode="decimal"
					placeholder="0.00"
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
					label="Categoría *"
					disabled={isCredit}
					value={category}
					error={errors.category}
					onChange={(event) => update({ category: event.target.value })}
				>
					{categories.map((option) => (
						<option key={option}>{option}</option>
					))}
				</SelectField>
				<SelectField
					label="Proyecto"
					value={form.projectId}
					onChange={(event) => update({ projectId: event.target.value })}
				>
					<option value="">— Sin proyecto —</option>
					{projects.map((project) => (
						<option key={project.id} value={project.id}>
							{project.name}
						</option>
					))}
				</SelectField>
				<TextField
					wide
					label="Concepto / descripción"
					placeholder="Describe el movimiento"
					value={form.concept}
					onChange={(event) => update({ concept: event.target.value })}
				/>

				{form.type === "Ingreso" && !isEditing && (
					<SelectField
						wide
						label="Origen del ingreso"
						value={form.origin}
						onChange={(event) =>
							update({ origin: event.target.value as IncomeOrigin })
						}
					>
						<option value="normal">Ingreso normal (venta, cobro, servicio…)</option>
						<option value="credit">
							Proviene de un crédito / préstamo (pasivo)
						</option>
					</SelectField>
				)}

				{isCredit && (
					<>
						<h3 className="border-t border-border pt-3 text-xs font-semibold text-foreground @sm:col-span-2">
							Datos del crédito
						</h3>
						<TextField
							wide
							label="Acreedor (quién presta) *"
							placeholder="Banco, financiera, socio…"
							value={form.lender}
							error={errors.lender}
							onChange={(event) => update({ lender: event.target.value })}
						/>
						<SelectField
							wide
							label="¿Cómo se calcula lo que debes? *"
							value={form.calculation}
							error={errors.calculation}
							onChange={(event) => update({ calculation: event.target.value })}
						>
							{creditCalculations.map((item) => (
								<option key={item}>{item}</option>
							))}
						</SelectField>
						<TextField
							label="Tasa anual (%) *"
							inputMode="decimal"
							value={form.annualRate}
							error={errors.annualRate}
							onChange={(event) => update({ annualRate: event.target.value })}
						/>
						<TextField
							label="Plazo (meses) *"
							inputMode="numeric"
							value={form.termMonths}
							error={errors.termMonths}
							onChange={(event) => update({ termMonths: event.target.value })}
						/>
						<p className="flex gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground @sm:col-span-2">
							<Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
							<span>
								Se registra el monto como <strong>ingreso</strong> (entra a Bancos)
								y se crea un <strong>crédito (pasivo)</strong> por el mismo importe,
								con su tabla de amortización en el módulo <strong>Créditos</strong>.
							</span>
						</p>
					</>
				)}

				{saveError && (
					<p role="alert" className="text-xs text-red-600 @sm:col-span-2 dark:text-red-400">
						{saveError}
					</p>
				)}
			</div>
		</Drawer>
	);
}
