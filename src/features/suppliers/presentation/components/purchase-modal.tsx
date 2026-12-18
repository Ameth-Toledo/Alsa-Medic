"use client";

import { formatAmount } from "../../../../core/lib/format-amount";
import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Drawer from "../../../../shared/components/ui/drawer";
import { useDrawerPresence } from "../../../../shared/hooks/use-drawer-presence";
import {
	buttonStyles,
	linkStyles,
} from "../../../../shared/components/kit/styles";
import { paymentMethods, type PaymentMethod } from "../../domain/models/payment-method";
import type { PurchaseModalProps } from "../models/purchase-modal-props";
import { usePurchaseForm } from "../viewmodels/use-purchase-form";

const sectionStyles =
	"flex items-center justify-between gap-3 border-t border-border pt-3 text-xs font-semibold text-foreground @sm:col-span-2";

export default function PurchaseModal(props: PurchaseModalProps) {
	const { supplier, products, onClose } = props;
	const { isOpen, handleClose } = useDrawerPresence(onClose);
	const {
		form,
		errors,
		saveError,
		isSaving,
		totals,
		update,
		updateItem,
		selectProduct,
		addItem,
		removeItem,
		submit,
	} = usePurchaseForm({ ...props, onClose: handleClose });

	return (
		<Drawer
			open={isOpen}
			id="purchase-panel"
			initialFocus="[data-autofocus]"
			title="Compra/Inversión"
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
						{isSaving ? "Guardando…" : "✓ Guardar"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<TextField
					wide
					data-autofocus
					type="date"
					label="Fecha *"
					value={form.date}
					error={errors.date}
					onChange={(event) => update({ date: event.target.value })}
				/>

				{form.items.map((item, index) => (
					<div key={item.key} className="contents">
						<div className={sectionStyles}>
							<h3>Artículo {index + 1}</h3>
							{form.items.length > 1 && (
								<button
									type="button"
									onClick={() => removeItem(item.key)}
									className={linkStyles}
								>
									Quitar
								</button>
							)}
						</div>
						<SelectField
							label="Producto de inventario"
							value={item.productId}
							onChange={(event) => selectProduct(item.key, event.target.value)}
						>
							<option value="">— No es producto de inventario —</option>
							{products.map((product) => (
								<option key={product.id} value={product.id}>
									{product.name}
								</option>
							))}
						</SelectField>
						<TextField
							label="Artículo o concepto *"
							value={item.concept}
							error={errors[`concept-${item.key}`]}
							onChange={(event) => updateItem(item.key, { concept: event.target.value })}
						/>
						<TextField
							label="Cantidad *"
							inputMode="decimal"
							value={item.quantity}
							error={errors[`quantity-${item.key}`]}
							onChange={(event) => updateItem(item.key, { quantity: event.target.value })}
						/>
						<TextField
							label="Costo unitario ($) *"
							inputMode="decimal"
							placeholder="0.00"
							value={item.unitCost}
							error={errors[`unitCost-${item.key}`]}
							onChange={(event) => updateItem(item.key, { unitCost: event.target.value })}
						/>
					</div>
				))}
				<div className="@sm:col-span-2">
					<button
						type="button"
						onClick={addItem}
						className={linkStyles}
					>
						+ Agregar artículo
					</button>
				</div>

				<h3 className={sectionStyles}>Importes</h3>
				<TextField
					label="Envío ($)"
					inputMode="decimal"
					value={form.shipping}
					error={errors.shipping}
					onChange={(event) => update({ shipping: event.target.value })}
				/>
				<SelectField
					label="IVA"
					value={form.includesTax ? "16" : "0"}
					onChange={(event) => update({ includesTax: event.target.value === "16" })}
				>
					<option value="16">16 % sobre el subtotal</option>
					<option value="0">Sin IVA</option>
				</SelectField>
				<div className="rounded-lg bg-muted p-3 @sm:col-span-2">
					<p className="text-xs text-muted-foreground">
						Subtotal {formatAmount(totals.subtotal)} · Envío{" "}
						{formatAmount(totals.shipping)} · IVA {formatAmount(totals.tax)}
					</p>
					<p className="mt-1 flex justify-between text-sm font-semibold text-foreground">
						<span>Total</span>
						<span>{formatAmount(totals.total)}</span>
					</p>
				</div>
				{errors.total && (
					<p role="alert" className="text-[11px] text-red-600 @sm:col-span-2 dark:text-red-400">
						{errors.total}
					</p>
				)}

				<label className="flex items-center gap-2 text-xs text-foreground @sm:col-span-2">
					<input
						type="checkbox"
						checked={form.payNow}
						onChange={(event) => update({ payNow: event.target.checked })}
						className="size-4 accent-[#2A78D6]"
					/>
					Registrar el pago en este momento
				</label>
				{form.payNow && (
					<>
						<SelectField
							label="Método"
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
							label="Referencia / nota"
							value={form.reference}
							onChange={(event) => update({ reference: event.target.value })}
						/>
					</>
				)}
				<p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground @sm:col-span-2">
					La compra sube lo invertido y el saldo. Los productos de inventario
					generan una entrada. Solo el dinero pagado se registra como egreso.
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
