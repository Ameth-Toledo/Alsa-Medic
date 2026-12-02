"use client";

import {
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { SupplierModalProps } from "../models/supplier-modal-props";
import { useSupplierForm } from "../viewmodels/use-supplier-form";

export default function SupplierModal(props: SupplierModalProps) {
	const { supplier, onClose } = props;
	const { form, errors, saveError, isSaving, update, submit } = useSupplierForm(props);

	return (
		<Modal
			title={supplier ? "Editar proveedor" : "Nuevo proveedor"}
			onClose={onClose}
			onSubmit={submit}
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
			<TextField
				wide
				label="Dirección"
				value={form.address}
				onChange={(event) => update({ address: event.target.value })}
			/>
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
