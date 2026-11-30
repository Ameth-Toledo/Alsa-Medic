"use client";

import { useRef, useState } from "react";
import {
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";
import type { SupplierFormErrors } from "../../domain/models/supplier-form-errors";
import { validateSupplier } from "../../domain/supplier-rules";

interface SupplierModalProps {
	supplier?: Supplier;
	onClose: () => void;
	onSave: (form: SupplierForm, current?: Supplier) => void;
}

export default function SupplierModal({
	supplier,
	onClose,
	onSave,
}: SupplierModalProps) {
	const [form, setForm] = useState<SupplierForm>(() => ({
		name: supplier?.name ?? "",
		contact: supplier?.contact ?? "",
		phone: supplier?.phone ?? "",
		email: supplier?.email ?? "",
		rfc: supplier?.rfc ?? "",
		address: supplier?.address ?? "",
		notes: supplier?.notes ?? "",
	}));
	const [errors, setErrors] = useState<SupplierFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);

	const update = (patch: Partial<SupplierForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const handleSubmit = () => {
		if (savingRef.current) return;

		const nextErrors = validateSupplier(form);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			onSave(form, supplier);
			onClose();
		} catch {
			setSaveError("No se pudo guardar el proveedor. Inténtalo de nuevo.");
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return (
		<Modal
			title={supplier ? "Editar proveedor" : "Nuevo proveedor"}
			onClose={onClose}
			onSubmit={handleSubmit}
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving
							? "Guardando…"
							: supplier
								? "✓ Guardar cambios"
								: "✓ Crear"}
					</button>
				</>
			}
		>
			<TextField
				wide
				data-autofocus
				label="Nombre o razón social *"
				placeholder="Ej. Distribuidora ABC"
				value={form.name}
				error={errors.name}
				onChange={(event) => update({ name: event.target.value })}
			/>
			<TextField
				label="Persona de contacto"
				value={form.contact}
				onChange={(event) => update({ contact: event.target.value })}
			/>
			<TextField
				type="tel"
				label="Teléfono"
				value={form.phone}
				onChange={(event) => update({ phone: event.target.value })}
			/>
			<TextField
				type="email"
				label="Correo"
				value={form.email}
				error={errors.email}
				onChange={(event) => update({ email: event.target.value })}
			/>
			<TextField
				label="RFC"
				value={form.rfc}
				error={errors.rfc}
				onChange={(event) => update({ rfc: event.target.value })}
			/>
			{supplier && (
				<TextField
					wide
					label="Dirección"
					value={form.address}
					onChange={(event) => update({ address: event.target.value })}
				/>
			)}
			<TextAreaField
				wide
				label="Notas"
				value={form.notes}
				onChange={(event) => update({ notes: event.target.value })}
			/>
			{saveError && (
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{saveError}
				</p>
			)}
		</Modal>
	);
}
