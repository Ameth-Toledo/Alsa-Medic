"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { InventoryProductForm } from "../../domain/models/inventory-product-form";
import type { InventoryProductFormErrors } from "../../domain/models/inventory-product-form-errors";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import { validateInventoryProduct } from "../../domain/validate-inventory-product";
import type { InventoryProductFormOptions } from "../models/inventory-product-form-options";

function initialForm(product?: InventoryProduct): InventoryProductForm {
	return {
		name: product?.name ?? "",
		sku: product?.sku ?? "",
		unit: product?.unit ?? "pza",
		stock: String(product?.stock ?? 0),
		minimumStock: String(product?.minimumStock ?? 0),
		cost: (product?.cost ?? 0).toFixed(2),
		price: (product?.price ?? 0).toFixed(2),
		projectId: product?.projectId ?? "",
	};
}

export function useInventoryProductForm({
	open,
	product,
	products,
	onClose,
	onSave,
}: InventoryProductFormOptions) {
	const [form, setForm] = useState(() => initialForm(product));
	const [errors, setErrors] = useState<InventoryProductFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	useEffect(() => {
		if (!open) return;

		setForm(initialForm(product));
		setErrors({});
		setSaveError("");
		setIsSaving(false);
		savingRef.current = false;
	}, [open, product]);

	const update = (patch: Partial<InventoryProductForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async (event?: FormEvent<HTMLFormElement>) => {
		event?.preventDefault();
		if (savingRef.current) return;

		const nextErrors = validateInventoryProduct(form, products, product?.id);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form, product);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo guardar el producto. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return { form, errors, saveError, isSaving, update, submit };
}
