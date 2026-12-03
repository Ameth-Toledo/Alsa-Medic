"use client";

import { Plus } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	SelectField,
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import type { QuotationStatus } from "../../domain/models/quotation-status";
import type { QuotationModalProps } from "../models/quotation-modal-props";
import { quotationErrorClass } from "../models/quotation-form-styles";
import { useQuotationForm } from "../viewmodels/use-quotation-form";
import QuotationLineFields from "./quotation-line-fields";

export default function QuotationModal(props: QuotationModalProps) {
	const { open, quotation, onClose } = props;
	const quote = useQuotationForm(props);
	const { form, errors, totals } = quote;

	return (
		<Drawer
			open={open}
			id="quotation-panel"
			title={quote.isEditing ? `Editar ${quotation?.folio ?? "cotización"}` : "Nueva cotización"}
			subtitle="Selecciona productos del inventario o escribe uno nuevo; pon el precio a cada uno"
			onClose={onClose}
			onSubmit={quote.submit}
			initialFocus="#quotation-client"
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={quote.isSaving} className={buttonStyles.primary}>
						{quote.isSaving
							? "Guardando…"
							: quote.isEditing
								? "✓ Guardar cambios"
								: "✓ Crear cotización"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<SelectField
					id="quotation-client"
					label="Cliente registrado"
					value={form.clientId}
					onChange={(event) => quote.changeClient(event.target.value)}
				>
					<option value="">— Prospecto (escribir nombre) —</option>
					{quote.clients.map((client) => (
						<option key={client.id} value={client.id}>
							{client.name}
						</option>
					))}
				</SelectField>
				<TextField
					label="Nombre a mostrar *"
					placeholder="Cliente o prospecto"
					value={form.clientName}
					error={errors.clientName}
					onChange={(event) => quote.update({ clientName: event.target.value })}
				/>
				<TextField
					type="date"
					label="Fecha *"
					value={form.date}
					error={errors.date}
					onChange={(event) => quote.update({ date: event.target.value })}
				/>
				<TextField
					type="number"
					inputMode="numeric"
					min="1"
					step="1"
					label="Vigencia (días)"
					value={form.validityDays}
					error={errors.validityDays}
					onChange={(event) => quote.update({ validityDays: event.target.value })}
				/>
				<div className="min-w-0">
					<TextField
						type="number"
						inputMode="decimal"
						min="0"
						step="any"
						label="IVA (%)"
						value={form.ivaRate}
						error={errors.ivaRate}
						onChange={(event) => quote.update({ ivaRate: event.target.value })}
					/>
					{!errors.ivaRate && (
						<p className="mt-1 text-[11px] text-muted-foreground">0 = sin IVA</p>
					)}
				</div>
				<SelectField
					label="Estado"
					value={form.status}
					onChange={(event) =>
						quote.update({ status: event.target.value as QuotationStatus })
					}
				>
					{quote.statusOptions.map((status) => (
						<option key={status} value={status}>
							{status}
						</option>
					))}
				</SelectField>
				<div className="@sm:col-span-2">
					<TextField
						label="Folio"
						value={quotation?.folio ?? "Automático (COT-01 … COT-1000)"}
						readOnly
						disabled
					/>
				</div>
			</div>

			<section aria-labelledby="quotation-lines-title" className="space-y-3">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h3 id="quotation-lines-title" className="text-xs font-semibold text-foreground">
						Productos a cotizar
					</h3>
					<button type="button" onClick={quote.addLine} className={buttonStyles.secondary}>
						<Plus aria-hidden="true" className="size-4" />
						Agregar producto
					</button>
				</div>
				{errors.lines && (
					<p role="alert" className={quotationErrorClass}>{errors.lines}</p>
				)}
				{form.lines.map((line, index) => (
					<QuotationLineFields
						key={line.key}
						line={line}
						position={index + 1}
						products={quote.products}
						errors={errors.lineErrors[line.key]}
						canRemove={form.lines.length > 1}
						onChange={quote.updateLine}
						onProductChange={quote.changeProduct}
						onRemove={quote.removeLine}
					/>
				))}
			</section>

			<TextAreaField
				label="Condiciones / notas"
				placeholder="Formas de pago, tiempo de entrega, garantía…"
				value={form.notes}
				onChange={(event) => quote.update({ notes: event.target.value })}
			/>

			<div className="flex flex-wrap items-end justify-between gap-3 rounded-lg bg-muted/40 p-4">
				<p className="text-xs text-muted-foreground tabular-nums">
					Subtotal {formatAmount(totals.subtotal)} · IVA {formatAmount(totals.iva)}
				</p>
				<p className="text-right">
					<span className="block text-[11px] text-muted-foreground">Total</span>
					<span className="text-xl font-semibold text-foreground tabular-nums">
						{formatAmount(totals.total)}
					</span>
				</p>
			</div>

			{quote.saveError && (
				<p role="alert" className="text-xs text-red-600 dark:text-red-400">
					{quote.saveError}
				</p>
			)}
		</Drawer>
	);
}
