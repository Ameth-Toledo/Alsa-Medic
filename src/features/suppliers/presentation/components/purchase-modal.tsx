"use client";

import { useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { formatMoney } from "../../../../core/lib/format-money";
import {
	SelectField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Modal from "../../../../shared/components/kit/modal";
import {
	buttonStyles,
	linkStyles,
} from "../../../../shared/components/kit/styles";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type {
	PurchaseForm,
	PurchaseItemForm,
} from "../../domain/models/purchase-form";
import type { Supplier } from "../../domain/models/supplier";
import {
	paymentMethods,
	type PaymentMethod,
} from "../../domain/models/supplier-payment";
import {
	getPurchaseFormTotals,
	validatePurchase,
} from "../../domain/supplier-rules";

interface PurchaseModalProps {
	supplier: Supplier;
	products: InventoryProduct[];
	onClose: () => void;
	onSave: (form: PurchaseForm) => void;
}

function emptyItem(key: number): PurchaseItemForm {
	return { key, productId: "", concept: "", quantity: "1", unitCost: "" };
}

const sectionStyles =
	"flex items-center justify-between gap-3 border-t border-border pt-3 text-xs font-semibold text-foreground sm:col-span-2";

export default function PurchaseModal({
	supplier,
	products,
	onClose,
	onSave,
}: PurchaseModalProps) {
	const [form, setForm] = useState<PurchaseForm>(() => ({
		date: toIsoDate(new Date()),
		items: [emptyItem(1)],
		shipping: "0",
		includesTax: true,
		payNow: false,
		method: "Transferencia",
		reference: "",
	}));
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);
	const nextKey = useRef(2);
	const totals = getPurchaseFormTotals(form);

	const update = (patch: Partial<PurchaseForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const updateItem = (key: number, patch: Partial<PurchaseItemForm>) => {
		setForm((current) => ({
			...current,
			items: current.items.map((item) =>
				item.key === key ? { ...item, ...patch } : item,
			),
		}));
	};

	const selectProduct = (key: number, productId: string) => {
		const product = products.find((item) => item.id === productId);
		updateItem(
			key,
			product
				? { productId, concept: product.name, unitCost: String(product.unitCost) }
				: { productId: "" },
		);
	};

	const handleSubmit = () => {
		if (savingRef.current) return;

		const nextErrors = validatePurchase(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			onSave(form);
			onClose();
		} catch {
			setSaveError("No se pudo guardar la compra. Inténtalo de nuevo.");
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return (
		<Modal
			title="Compra/Inversión"
			subtitle={supplier.name}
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
								onClick={() =>
									update({
										items: form.items.filter((other) => other.key !== item.key),
									})
								}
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
			<div className="sm:col-span-2">
				<button
					type="button"
					onClick={() =>
						update({ items: [...form.items, emptyItem(nextKey.current++)] })
					}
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
			<div className="rounded-lg bg-muted p-3 sm:col-span-2">
				<p className="text-xs text-muted-foreground">
					Subtotal {formatMoney(totals.subtotal)} · Envío{" "}
					{formatMoney(totals.shipping)} · IVA {formatMoney(totals.tax)}
				</p>
				<p className="mt-1 flex justify-between text-sm font-semibold text-foreground">
					<span>Total</span>
					<span>{formatMoney(totals.total)}</span>
				</p>
			</div>
			{errors.total && (
				<p role="alert" className="text-[11px] text-red-600 sm:col-span-2 dark:text-red-400">
					{errors.total}
				</p>
			)}

			<label className="flex items-center gap-2 text-xs text-foreground sm:col-span-2">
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
			<p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground sm:col-span-2">
				La compra sube lo invertido y el saldo. Los productos de inventario
				generan una entrada. Solo el dinero pagado se registra como egreso.
			</p>
			{saveError && (
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{saveError}
				</p>
			)}
		</Modal>
	);
}
