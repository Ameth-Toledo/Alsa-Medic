import { isSameName, normalizeText, parseAmount } from "../../../core/lib/text";
import type { Sale } from "../../sales/domain/models/sale";
import { getSaleBalance } from "../../sales/domain/sale-status-rules";
import type { Project } from "./models/project";
import type { ProjectFilters } from "./models/project-filters";
import type { ProjectForm } from "./models/project-form";
import type { ProjectFormErrors } from "./models/project-form-errors";

export function formatProjectCode(number: number) {
	return `PRY-${String(number).padStart(3, "0")}`;
}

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

export function getProjectSales(project: Project, sales: Sale[]) {
	return sales.filter((sale) => isSameName(sale.project, project.name));
}

export function getSalesTotals(sales: Sale[]) {
	return sales.reduce(
		(totals, sale) => ({
			billed: totals.billed + sale.total,
			due: totals.due + getSaleBalance(sale),
		}),
		{ billed: 0, due: 0 },
	);
}

export function filterProjects(projects: Project[], filters: ProjectFilters) {
	const query = normalizeText(filters.query);

	return projects.filter(
		(project) =>
			(!query ||
				normalizeText(`${project.name} ${project.client ?? ""}`).includes(
					query,
				)) &&
			(filters.kind === "Todos" || project.kind === filters.kind) &&
			(!filters.status || project.status === filters.status),
	);
}
