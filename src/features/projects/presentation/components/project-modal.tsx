"use client";

import { useRef, useState } from "react";
import {
	SelectField,
	TextAreaField,
	TextField,
} from "../../../../shared/components/kit/form-field";
import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { toIsoDate } from "../../../../core/lib/format-date";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";
import type { ProjectFormErrors } from "../../domain/models/project-form-errors";
import { projectKinds, type ProjectKind } from "../../domain/models/project-kind";
import {
	projectStatuses,
	type ProjectStatus,
} from "../../domain/models/project-status";
import { validateProject } from "../../domain/project-rules";

interface ProjectModalProps {
	project?: Project;
	projects: Project[];
	clients: string[];
	onClose: () => void;
	onSave: (form: ProjectForm, current?: Project) => void;
}

function initialForm(project?: Project): ProjectForm {
	return {
		name: project?.name ?? "",
		kind: project?.kind ?? "",
		status: project?.status ?? "Activo",
		client: project?.client ?? "",
		incomeGoal: project?.incomeGoal ? String(project.incomeGoal) : "",
		startDate: project ? (project.startDate ?? "") : toIsoDate(new Date()),
		targetDate: project?.targetDate ?? "",
		notes: project?.notes ?? "",
	};
}

export default function ProjectModal({
	project,
	projects,
	clients,
	onClose,
	onSave,
}: ProjectModalProps) {
	const [form, setForm] = useState(() => initialForm(project));
	const [errors, setErrors] = useState<ProjectFormErrors>({});
	const [saveError, setSaveError] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);
	const clientOptions =
		project?.client && !clients.includes(project.client)
			? [...clients, project.client]
			: clients;

	const update = (patch: Partial<ProjectForm>) => {
		setForm((current) => ({ ...current, ...patch }));
	};

	const handleSubmit = () => {
		if (savingRef.current) return;

		const nextErrors = validateProject(form, projects, project?.id);
		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) return;

		savingRef.current = true;
		setIsSaving(true);
		try {
			onSave(form, project);
			onClose();
		} catch {
			setSaveError("No se pudo guardar el proyecto. Inténtalo de nuevo.");
			savingRef.current = false;
			setIsSaving(false);
		}
	};

	return (
		<Modal
			title={project ? "Editar proyecto" : "Nuevo proyecto"}
			subtitle={
				project
					? "Actualiza los datos del emprendimiento"
					: "Registra un emprendimiento y clasifícalo"
			}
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
							: project
								? "✓ Guardar cambios"
								: "✓ Crear proyecto"}
					</button>
				</>
			}
		>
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
					<option key={client}>{client}</option>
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
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{saveError}
				</p>
			)}
		</Modal>
	);
}
