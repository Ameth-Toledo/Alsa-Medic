"use client";

import { useRef, useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";
import type { ProjectFormErrors } from "../../domain/models/project-form-errors";
import { validateProject } from "../../domain/validate-project";
import type { ProjectModalProps } from "../models/project-modal-props";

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

/** Estado del formulario: validación, guardado y errores. */
export function useProjectForm({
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

	const submit = () => {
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

	return { form, errors, saveError, isSaving, clientOptions, update, submit };
}
