"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import type { Client } from "../../domain/models/client";
import type { ClientForm } from "../../domain/models/client-form";
import type { ClientFormErrors } from "../../domain/models/client-form-errors";
import { validateClient } from "../../domain/validate-client";
import type { ClientFormOptions } from "../models/client-form-options";

function initialForm(client?: Client): ClientForm {
	return {
		name: client?.name ?? "",
		contact: client?.contact ?? "",
		phone: client?.phone ?? "",
		email: client?.email ?? "",
		rfc: client?.rfc ?? "",
		address: client?.address ?? "",
		notes: client?.notes ?? "",
	};
}

/** Estado del formulario: validación, guardado y errores. */
export function useClientForm({ open, client, onClose, onSave }: ClientFormOptions) {
	const [form, setForm] = useState(() => initialForm(client));
	const [errors, setErrors] = useState<ClientFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	useEffect(() => {
		if (!open) return;
		setForm(initialForm(client));
		setErrors({});
		setSaveError("");
		setIsSaving(false);
		savingRef.current = false;
	}, [open, client]);

	const update = (patch: Partial<ClientForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const submit = async (event?: FormEvent<HTMLFormElement>) => {
		event?.preventDefault();
		if (savingRef.current) return;

		const nextErrors = validateClient(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(form, client);
			onClose();
		} catch (error) {
			setSaveError(getErrorMessage(error, "No se pudo guardar el cliente. Inténtalo de nuevo."));
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return { form, errors, saveError, isSaving, update, submit };
}
