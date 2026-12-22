"use client";

import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import type { InventoryProductModalProps } from "../models/inventory-product-modal-props";
import { useInventoryProductForm } from "../viewmodels/use-inventory-product-form";

export default function InventoryProductModal({
	open,
	product,
	projects,
	onClose,
	...options
}: InventoryProductModalProps) {
	const { form, errors, saveError, isSaving, update, submit } =
		useInventoryProductForm({ open, product, projects, onClose, ...options });

	return (
		<Drawer
			open={open}
			id="inventory-product-panel"
			title={product ? "Editar producto" : "Nuevo producto"}
			subtitle={
				product
					? "Actualiza existencias, costos y precio"
					: "Registra un producto y su existencia inicial"
			}
			onClose={onClose}
			onSubmit={submit}
			initialFocus="#inventory-product-name"
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving
							? "Guardando…"
							: product
								? "✓ Guardar cambios"
								: "✓ Crear producto"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<TextField
					wide
					id="inventory-product-name"
					label="Nombre del producto *"
					placeholder="Ej. Guantes de nitrilo M"
					value={form.name}
					error={errors.name}
					onChange={(event) => update({ name: event.target.value })}
				/>
				<TextField
					label="SKU"
					placeholder="Ej. GUA-NIT-M"
					value={form.sku}
					error={errors.sku}
					onChange={(event) => update({ sku: event.target.value })}
				/>
				<TextField
					label="Unidad"
					placeholder="pza"
					value={form.unit}
					onChange={(event) => update({ unit: event.target.value })}
				/>
				<TextField
					type="number"
					inputMode="numeric"
					min="0"
					step="1"
					label="Existencia"
					value={form.stock}
					error={errors.stock}
					onChange={(event) => update({ stock: event.target.value })}
				/>
				<TextField
					type="number"
					inputMode="numeric"
					min="0"
					step="1"
					label="Stock mínimo"
					value={form.minimumStock}
					error={errors.minimumStock}
					onChange={(event) => update({ minimumStock: event.target.value })}
				/>
				<TextField
					inputMode="decimal"
					label="Costo ($)"
					placeholder="0.00"
					value={form.cost}
					error={errors.cost}
					onChange={(event) => update({ cost: event.target.value })}
				/>
				<TextField
					inputMode="decimal"
					label="Precio de venta ($)"
					placeholder="0.00"
					value={form.price}
					error={errors.price}
					onChange={(event) => update({ price: event.target.value })}
				/>
				<SelectField
					wide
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
