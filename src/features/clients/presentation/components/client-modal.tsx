"use client";

import {
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import type { ClientModalProps } from "../models/client-modal-props";
import { useClientForm } from "../viewmodels/use-client-form";

export default function ClientModal(props: ClientModalProps) {
	const { open, client, onClose } = props;
	const { form, errors, saveError, isSaving, update, submit } =
		useClientForm(props);

	return (
		<Drawer
			open={open}
			id="client-panel"
			title={client ? "Editar cliente" : "Nuevo cliente"}
			subtitle={
				client
					? "Actualiza los datos de contacto y facturación"
					: "Registra los datos de contacto y facturación"
			}
			onClose={onClose}
			onSubmit={submit}
			initialFocus="#client-name"
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" disabled={isSaving} className={buttonStyles.primary}>
						{isSaving
							? "Guardando…"
							: client
								? "✓ Guardar cambios"
								: "✓ Crear cliente"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<TextField
					wide
					id="client-name"
					label="Nombre o razón social *"
					placeholder="Ej. Comercializadora del Norte"
					value={form.name}
					error={errors.name}
					onChange={(event) => update({ name: event.target.value })}
				/>
				<TextField
					label="Persona de contacto"
					placeholder="Nombre"
					value={form.contact}
					onChange={(event) => update({ contact: event.target.value })}
				/>
				<TextField
					type="tel"
					label="Teléfono"
					placeholder="55 0000 0000"
					value={form.phone}
					onChange={(event) => update({ phone: event.target.value })}
				/>
				<TextField
					type="email"
					label="Correo"
					placeholder="correo@ejemplo.com"
					value={form.email}
					error={errors.email}
					onChange={(event) => update({ email: event.target.value })}
				/>
				<TextField
					label="RFC"
					placeholder="Opcional"
					value={form.rfc}
					error={errors.rfc}
					onChange={(event) => update({ rfc: event.target.value })}
				/>
				<TextField
					wide
					label="Dirección"
					placeholder="Opcional"
					value={form.address}
					onChange={(event) => update({ address: event.target.value })}
				/>
				<TextAreaField
					wide
					label="Notas"
					placeholder="Opcional"
					value={form.notes}
					onChange={(event) => update({ notes: event.target.value })}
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
