"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { getPurchaseFormTotals } from "../../domain/get-purchase-form-totals";
import type { PurchaseForm } from "../../domain/models/purchase-form";
import type { PurchaseItemForm } from "../../domain/models/purchase-item-form";
import { validatePurchase } from "../../domain/validate-purchase";
import type { PurchaseFormOptions } from "../models/purchase-form-options";

function emptyItem(key: number): PurchaseItemForm {
	return { key, productId: "", concept: "", quantity: "1", unitCost: "" };
}

/** Estado del formulario de compra: artículos, importes, validación y guardado. */
export function usePurchaseForm({ products, onClose, onSave }: PurchaseFormOptions) {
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

	const submit = async () => {
		if (savingRef.current) return;

		const nextErrors = validatePurchase(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo guardar la compra. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return {
		form,
		errors,
		saveError,
		isSaving,
		totals: getPurchaseFormTotals(form),
		update,
		updateItem,
		selectProduct,
		addItem: () => update({ items: [...form.items, emptyItem(nextKey.current++)] }),
		removeItem: (key: number) =>
			update({ items: form.items.filter((item) => item.key !== key) }),
		submit,
	};
}
