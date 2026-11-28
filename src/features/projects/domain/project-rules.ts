import { roundMoney } from "../../../core/lib/format-money";
import { normalizeText, parseAmount } from "../../../core/lib/text";
import type { Sale } from "../../sales/domain/models/sale";
import { getSaleBalance } from "../../sales/domain/sale-status-rules";
import type { Transaction } from "../../transactions/domain/models/transaction";
import {
	getTotals,
	sortTransactions,
} from "../../transactions/domain/transaction-rules";
import type { Project, ProjectKind, ProjectStatus } from "./models/project";
import type { ProjectForm, ProjectFormErrors } from "./models/project-form";

export function formatProjectCode(number: number) {
	return `PRY-${String(number).padStart(3, "0")}`;
}

export function validateProject(
	form: ProjectForm,
	projects: Project[],
	editingId?: string,
): ProjectFormErrors {
	const errors: ProjectFormErrors = {};
	const name = normalizeText(form.name);

	if (!name) {
		errors.name = "Escribe el nombre del proyecto.";
	} else if (
		// Las ventas se relacionan con el proyecto por su nombre.
		projects.some(
			(project) =>
				project.id !== editingId && normalizeText(project.name) === name,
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
	return sales.filter((sale) => sale.project === project.name);
}

export function getSalesTotals(sales: Sale[]) {
	return sales.reduce(
		(totals, sale) => ({
			billed: totals.billed + sale.total,
			collected: totals.collected + sale.paid,
			due: totals.due + getSaleBalance(sale),
		}),
		{ billed: 0, collected: 0, due: 0 },
	);
}

export interface ProjectFilters {
	query: string;
	kind: ProjectKind | "Todos";
	status: ProjectStatus | "";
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

/** Todas las cifras del detalle salen de aquí para que siempre coincidan. */
export function getProjectOverview(
	project: Project,
	allSales: Sale[],
	allTransactions: Transaction[],
) {
	const sales = getProjectSales(project, allSales).sort(
		(a, b) => b.date.localeCompare(a.date) || b.folio.localeCompare(a.folio),
	);
	const transactions = sortTransactions(
		allTransactions.filter((item) => item.projectId === project.id),
	);
	const totals = getSalesTotals(sales);
	const expenses = getTotals(transactions).expense;

	return {
		sales,
		transactions,
		...totals,
		expenses,
		/** Utilidad (caja) = Cobrado − Egresos. */
		profit: roundMoney(totals.collected - expenses),
		goalProgress:
			project.incomeGoal > 0
				? (totals.collected / project.incomeGoal) * 100
				: null,
	};
}
