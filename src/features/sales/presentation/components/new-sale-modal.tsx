"use client";

import { formatAmount } from "@/core/lib/format-amount";
import Drawer from "@/shared/components/ui/drawer";
import type { NewSaleModalProps } from "../models/new-sale-modal-props";
import { saleErrorClass, saleInputClass } from "../models/sale-form-styles";
import { useNewSaleForm } from "../viewmodels/use-new-sale-form";
import SaleConceptLine from "./sale-concept-line";

export default function NewSaleModal(props: NewSaleModalProps) {
	const { open, onClose } = props;
	const sale = useNewSaleForm(props);
	const { form, errors } = sale;

	return (
		<Drawer
			open={open}
			id="new-sale-panel"
			title={props.sale ? `Editar ${props.sale.folio}` : "Nueva venta"}
			subtitle={
				props.sale
					? "Corrige conceptos, precios o datos; los abonos ya registrados se conservan"
					: "Selecciona cliente y agrega productos o servicios"
			}
			onClose={onClose}
			onSubmit={sale.submit}
			initialFocus="#sale-client"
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
						disabled={sale.isSaving || sale.total < sale.applied}
						className="rounded-lg bg-[#D5FF66] px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
					>
						{sale.isSaving ? "Guardando…" : props.sale ? "✓ Guardar cambios" : "✓ Crear venta"}
					</button>
				</>
			}
		>
			{(sale.optionsError || sale.submitError) && (
				<p role="alert" className="mb-4 text-xs text-red-600 dark:text-red-400">
					{sale.submitError || sale.optionsError}
				</p>
			)}

			{props.sale && (
				<div
					role="status"
					className={`mb-4 rounded-lg border p-3 text-xs ${
						sale.total < sale.applied
							? "border-red-500/40 bg-red-500/5 text-red-600 dark:text-red-400"
							: "border-border bg-muted/40 text-muted-foreground"
					}`}
				>
					Ya abonado y acreditado: {formatAmount(sale.applied)}.{" "}
					{sale.total < sale.applied
						? "El total no puede ser menor a lo ya aplicado."
						: "El saldo se recalcula con el total nuevo."}
				</div>
			)}

			<div className="grid gap-4 @sm:grid-cols-2">
				<div className="space-y-1">
					<label htmlFor="sale-client" className="text-xs text-muted-foreground">
						Cliente *
					</label>
					<select
						id="sale-client"
						value={form.client}
						onChange={(event) => sale.update({ client: event.target.value })}
						aria-invalid={Boolean(errors.client)}
						className={saleInputClass}
					>
						<option value="">— Selecciona —</option>
						{sale.clients.map((item) => (
							<option key={item.id} value={item.id}>
								{item.name}
							</option>
						))}
					</select>
					{errors.client && <p className={saleErrorClass}>{errors.client}</p>}
				</div>

				<div className="space-y-1">
					<label htmlFor="sale-project" className="text-xs text-muted-foreground">
						Proyecto
					</label>
					<select
						id="sale-project"
						value={form.project}
						onChange={(event) => sale.update({ project: event.target.value })}
						className={saleInputClass}
					>
						<option value="">— Sin proyecto —</option>
						{sale.projectOptions.map((item) => (
							<option key={item.id} value={item.id}>
								{item.name}
							</option>
						))}
					</select>
				</div>

				<div className="space-y-1">
					<label htmlFor="sale-date" className="text-xs text-muted-foreground">
						Fecha *
					</label>
					<input
						id="sale-date"
						type="date"
						value={form.date}
						onChange={(event) => sale.update({ date: event.target.value })}
						aria-invalid={Boolean(errors.date)}
						className={saleInputClass}
					/>
					{errors.date && <p className={saleErrorClass}>{errors.date}</p>}
				</div>

				<div className="space-y-1">
					<label htmlFor="sale-folio" className="text-xs text-muted-foreground">
						Folio
					</label>
					<input
						id="sale-folio"
						type="text"
						value={props.sale?.folio ?? "Automático"}
						readOnly
						className={`${saleInputClass} text-muted-foreground`}
					/>
				</div>
			</div>

			<div className="space-y-3">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h3 className="text-xs font-semibold text-foreground">Conceptos</h3>
					<button
						type="button"
						onClick={sale.addLine}
						className="rounded-lg border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						+ Agregar concepto
					</button>
				</div>

				{errors.concepts && <p className={saleErrorClass}>{errors.concepts}</p>}

				{form.lines.map((line, index) => (
					<SaleConceptLine
						key={line.key}
						line={line}
						position={index + 1}
						catalogItems={sale.catalogItems}
						errors={errors.lines[line.key]}
						onChange={sale.updateLine}
						onCatalogChange={sale.changeCatalog}
						onRemove={sale.removeLine}
					/>
				))}
			</div>

			<div className="space-y-1">
				<label htmlFor="sale-notes" className="text-xs text-muted-foreground">
					Notas
				</label>
				<textarea
					id="sale-notes"
					value={form.notes}
					onChange={(event) => sale.update({ notes: event.target.value })}
					placeholder="Observaciones de la venta…"
					rows={3}
					className={`${saleInputClass} h-auto py-2`}
				/>
			</div>

			<div className="flex items-center justify-between rounded-lg bg-muted/40 p-4">
				<span className="text-xs font-medium text-muted-foreground">
					Total de la venta
				</span>
				<span className="text-lg font-semibold text-foreground">
					{formatAmount(sale.total)}
				</span>
			</div>
		</Drawer>
	);
}
