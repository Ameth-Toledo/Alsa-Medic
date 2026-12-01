import { isSameName, normalizeText, parseAmount } from "../../../core/lib/text";
import type { Project } from "./models/project";
import type { ProjectForm } from "./models/project-form";
import type { ProjectFormErrors } from "./models/project-form-errors";

export function validateProject(
	form: ProjectForm,
	projects: Project[],
	editingId?: string,
): ProjectFormErrors {
	const errors: ProjectFormErrors = {};

	if (!normalizeText(form.name)) {
		errors.name = "Escribe el nombre del proyecto.";
	} else if (
		// Las ventas se relacionan con el proyecto por su nombre.
		projects.some(
			(project) => project.id !== editingId && isSameName(project.name, form.name),
		)
	) {
		errors.name = "Ya existe un proyecto con ese nombre.";
	}

	if (!form.kind) errors.kind = "Elige una clasificación.";

	if (form.incomeGoal.trim() && !(parseAmount(form.incomeGoal) >= 0)) {
		errors.incomeGoal = "La meta debe ser un número igual o mayor a 0.";
	}

	if (form.startDate && form.targetDate && form.targetDate < form.startDate) {
		errors.targetDate = "Debe ser igual o posterior al inicio.";
	}

	return errors;
}
