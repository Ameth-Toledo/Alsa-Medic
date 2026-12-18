"use client";

import {
	SelectField,
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import {
	inventoryMovementTypes,
	type InventoryMovementType,
} from "../../domain/models/inventory-movement-type";
import type { InventoryMovementModalProps } from "../models/inventory-movement-modal-props";
import { useInventoryMovementForm } from "../viewmodels/use-inventory-movement-form";

export default function InventoryMovementModal({
	open,
	product,
	initialType,
	onClose,
	onSave,
}: InventoryMovementModalProps) {
	const { form, errors, saveError, isSaving, update, submit } =
		useInventoryMovementForm({ open, product, initialType, onClose, onSave });

	return (
		<Drawer
			open={open}
			id="inventory-movement-panel"
			title="Registrar movimiento"
			subtitle={
				product
					? `${product.name} · Existencia actual: ${product.stock} ${product.unit}`
					: undefined
			}
			onClose={onClose}
			onSubmit={submit}
			initialFocus="#inventory-movement-quantity"
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving ? "Registrando…" : "✓ Registrar"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<SelectField
					label="Tipo *"
					value={form.type}
					error={errors.type}
					onChange={(event) =>
						update({ type: event.target.value as InventoryMovementType })
					}
				>
					{inventoryMovementTypes.map((type) => (
						<option key={type}>{type}</option>
					))}
				</SelectField>
				<TextField
					id="inventory-movement-quantity"
					type="number"
					inputMode="numeric"
					min="1"
					step="1"
					label="Cantidad *"
					placeholder="0"
					value={form.quantity}
					error={errors.quantity}
					onChange={(event) => update({ quantity: event.target.value })}
				/>
				<TextField
					type="date"
					label="Fecha *"
					value={form.date}
					error={errors.date}
					onChange={(event) => update({ date: event.target.value })}
				/>
				<TextAreaField
					wide
					label="Nota"
					placeholder="Ej. Compra a proveedor, merma o traslado…"
					value={form.note}
					onChange={(event) => update({ note: event.target.value })}
				/>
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
