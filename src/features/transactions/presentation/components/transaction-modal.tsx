"use client";

import { Info } from "lucide-react";
import { useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Modal from "../../../../shared/components/kit/modal";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { Project } from "../../../projects/domain/models/project";
import {
	creditIncomeCategory,
	type Transaction,
	type TransactionType,
} from "../../domain/models/transaction";
import {
	creditCalculations,
	type IncomeOrigin,
	type TransactionForm,
	type TransactionFormErrors,
} from "../../domain/models/transaction-form";
import {
	getCategories,
	isCreditIncome,
	validateTransaction,
} from "../../domain/transaction-rules";

interface TransactionModalProps {
	initialType: TransactionType;
	/** Movimiento manual que se está editando. */
	transaction?: Transaction;
	initialProjectId?: string;
	projects: Project[];
	onClose: () => void;
	onSave: (form: TransactionForm) => void;
}

const typeOptions: { value: TransactionType; label: string }[] = [
	{ value: "Ingreso", label: "↑ Ingreso" },
	{ value: "Egreso", label: "↓ Egreso" },
];

export default function TransactionModal({
	initialType,
	transaction,
	initialProjectId = "",
	projects,
	onClose,
	onSave,
}: TransactionModalProps) {
	const [form, setForm] = useState<TransactionForm>(() => ({
		type: transaction?.type ?? initialType,
		amount: transaction ? String(transaction.amount) : "",
		date: transaction?.date ?? toIsoDate(new Date()),
		category: transaction?.category ?? getCategories(initialType)[0],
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
	const noun = form.type === "Ingreso" ? "ingreso" : "egreso";

	const update = (patch: Partial<TransactionForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const handleSubmit = () => {
		if (savingRef.current) return;

		const nextErrors = validateTransaction(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			onSave(form);
			onClose();
		} catch {
			setSaveError("No se pudo guardar el movimiento. Inténtalo de nuevo.");
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return (
		<Modal
			title={`${transaction ? "Editar" : "Nuevo"} ${noun}`}
			subtitle={
				form.type === "Ingreso"
					? "Registra una entrada de dinero"
					: "Registra una salida de dinero"
			}
			onClose={onClose}
			onSubmit={handleSubmit}
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving ? "Guardando…" : "✓ Guardar"}
					</button>
				</>
			}
		>
			<div className="sm:col-span-2">
				<SegmentedControl
					fullWidth
					label="Tipo de movimiento"
					options={typeOptions}
					value={form.type}
					onChange={(type) => {
						update({ type, category: getCategories(type)[0], origin: "normal" });
						setErrors({});
					}}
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
				value={isCredit ? creditIncomeCategory : form.category}
				error={errors.category}
				onChange={(event) => update({ category: event.target.value })}
			>
				{(isCredit ? [creditIncomeCategory] : getCategories(form.type)).map(
					(category) => (
						<option key={category}>{category}</option>
					),
				)}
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

			{form.type === "Ingreso" && !transaction && (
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
					<h3 className="border-t border-border pt-3 text-xs font-semibold text-foreground sm:col-span-2">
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
					<p className="flex gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground sm:col-span-2">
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
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{saveError}
				</p>
			)}
		</Modal>
	);
}
