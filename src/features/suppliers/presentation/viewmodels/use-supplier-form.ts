"use client";

import { getErrorMessage } from "../../../../core/http/api-error";
import { useRef, useState } from "react";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";
import type { SupplierFormErrors } from "../../domain/models/supplier-form-errors";
import { validateSupplier } from "../../domain/validate-supplier";
import type { SupplierFormOptions } from "../models/supplier-form-options";

function initialForm(supplier?: Supplier): SupplierForm {
	return {
		name: supplier?.name ?? "",
		contact: supplier?.contact ?? "",
		phone: supplier?.phone ?? "",
		email: supplier?.email ?? "",
		rfc: supplier?.rfc ?? "",
		address: supplier?.address ?? "",
		notes: supplier?.notes ?? "",
	};
}

/** Estado del formulario: validación, guardado y errores. */
export function useSupplierForm({ supplier, onClose, onSave }: SupplierFormOptions) {
	const [form, setForm] = useState(() => initialForm(supplier));
	const [errors, setErrors] = useState<SupplierFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	const update = (patch: Partial<SupplierForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async () => {
		if (savingRef.current) return;

		const nextErrors = validateSupplier(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form, supplier);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo guardar el proveedor. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return { form, errors, saveError, isSaving, update, submit };
}
