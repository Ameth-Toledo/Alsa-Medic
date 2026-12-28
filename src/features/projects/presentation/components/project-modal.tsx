"use client";

import {
	SelectField,
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Drawer from "../../../../shared/components/ui/drawer";
import { useDrawerPresence } from "../../../../shared/hooks/use-drawer-presence";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { projectKinds, type ProjectKind } from "../../domain/models/project-kind";
import {
	projectStatuses,
	type ProjectStatus,
} from "../../domain/models/project-status";
import type { ProjectModalProps } from "../models/project-modal-props";
import { useProjectForm } from "../viewmodels/use-project-form";

export default function ProjectModal(props: ProjectModalProps) {
	const { project, onClose } = props;
	const { isOpen, handleClose } = useDrawerPresence(onClose);
	const { form, errors, saveError, isSaving, clientOptions, update, submit } =
		useProjectForm({ ...props, onClose: handleClose });

	return (
		<Drawer
			open={isOpen}
			id="project-panel"
			initialFocus="[data-autofocus]"
			title={project ? "Editar proyecto" : "Nuevo proyecto"}
			subtitle={
				project
					? "Actualiza los datos del emprendimiento"
					: "Registra un emprendimiento y clasifícalo"
			}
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
						{isSaving
							? "Guardando…"
							: project
								? "✓ Guardar cambios"
								: "✓ Crear proyecto"}
					</button>
				</>
			}
		>
			<div className="grid gap-4 @sm:grid-cols-2">
				<TextField
					wide
					data-autofocus
					label="Nombre del proyecto *"
					placeholder="Ej. Venta de mochilas escolares"
					value={form.name}
					error={errors.name}
					onChange={(event) => update({ name: event.target.value })}
				/>
				<SelectField
					label="Clasificación *"
					value={form.kind}
					error={errors.kind}
					onChange={(event) =>
						update({ kind: event.target.value as ProjectKind | "" })
					}
				>
					<option value="">Selecciona…</option>
					{projectKinds.map((kind) => (
						<option key={kind}>{kind}</option>
					))}
				</SelectField>
				<SelectField
					label="Estado"
					value={form.status}
					onChange={(event) =>
						update({ status: event.target.value as ProjectStatus })
					}
				>
					{projectStatuses.map((status) => (
						<option key={status}>{status}</option>
					))}
				</SelectField>
				<SelectField
					label="Cliente principal"
					value={form.client}
					onChange={(event) => update({ client: event.target.value })}
				>
					<option value="">— Opcional —</option>
					{clientOptions.map((client) => (
						<option key={client.id} value={client.id}>
							{client.name}
						</option>
					))}
				</SelectField>
				<TextField
					label="Meta de ingresos ($)"
					inputMode="decimal"
					placeholder="0.00"
					value={form.incomeGoal}
					error={errors.incomeGoal}
					onChange={(event) => update({ incomeGoal: event.target.value })}
				/>
				<TextField
					type="date"
					label="Fecha de inicio"
					value={form.startDate}
					onChange={(event) => update({ startDate: event.target.value })}
				/>
				<TextField
					type="date"
					label="Fecha objetivo"
					min={form.startDate || undefined}
					value={form.targetDate}
					error={errors.targetDate}
					onChange={(event) => update({ targetDate: event.target.value })}
				/>
				<TextAreaField
					wide
					label="Descripción / notas"
					placeholder="Detalles del proyecto…"
					value={form.notes}
					onChange={(event) => update({ notes: event.target.value })}
				/>
				{saveError && (
					<p role="alert" className="text-xs text-red-600 @sm:col-span-2 dark:text-red-400">
						{saveError}
					</p>
				)}
			</div>
		</Drawer>
	);
}
