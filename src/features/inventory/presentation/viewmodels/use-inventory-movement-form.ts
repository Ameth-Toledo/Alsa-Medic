"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import type { InventoryMovementForm } from "../../domain/models/inventory-movement-form";
import type { InventoryMovementFormErrors } from "../../domain/models/inventory-movement-form-errors";
import { validateInventoryMovement } from "../../domain/validate-inventory-movement";
import type { InventoryMovementFormOptions } from "../models/inventory-movement-form-options";

function initialForm(initialType: InventoryMovementForm["type"]): InventoryMovementForm {
	return {
		type: initialType,
		quantity: "",
		date: toIsoDate(new Date()),
		note: "",
	};
}

export function useInventoryMovementForm({
	open,
	product,
	initialType,
	onClose,
	onSave,
}: InventoryMovementFormOptions) {
	const [form, setForm] = useState(() => initialForm(initialType));
	const [errors, setErrors] = useState<InventoryMovementFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	useEffect(() => {
		if (!open) return;

		setForm(initialForm(initialType));
		setErrors({});
		setSaveError("");
		setIsSaving(false);
		savingRef.current = false;
	}, [open, product, initialType]);

	const update = (patch: Partial<InventoryMovementForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async (event?: FormEvent<HTMLFormElement>) => {
		event?.preventDefault();
		if (savingRef.current || !product) return;

		const nextErrors = validateInventoryMovement(form, product);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo registrar el movimiento. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return { form, errors, saveError, isSaving, update, submit };
}
