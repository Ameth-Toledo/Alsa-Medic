import { roundMoney } from "../../../core/lib/round-money";
import { isSameName, normalizeText, parseAmount } from "../../../core/lib/text";
import type { Sale } from "../../sales/domain/models/sale";
import { getSaleBalance } from "../../sales/domain/sale-status-rules";
import type { Project } from "./models/project";
import type { ProjectMovement } from "./models/project-movement";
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

/** Única regla que relaciona una venta con un proyecto: el nombre normalizado. */
export function isProjectSale(project: Pick<Project, "name">, sale: Sale) {
	return isSameName(sale.project, project.name);
}

export function getProjectSales(project: Project, sales: Sale[]) {
	return sales.filter((sale) => isProjectSale(project, sale));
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

function sumMovements(movements: ProjectMovement[]) {
	return roundMoney(movements.reduce((total, item) => total + item.amount, 0));
}

/** Todas las cifras del detalle salen de aquí para que siempre coincidan. */
export function getProjectOverview<T extends ProjectMovement>(
	project: Project,
	allSales: Sale[],
	allMovements: T[],
) {
	const sales = getProjectSales(project, allSales).sort(
		(a, b) => b.date.localeCompare(a.date) || b.folio.localeCompare(a.folio),
	);
	const transactions = allMovements
		.filter((item) => item.projectId === project.id)
		.sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
	// Los abonos y otros ingresos automáticos ya se cuentan en la venta o son financiamiento.
	const manualIncome = sumMovements(
		transactions.filter((item) => item.type === "Ingreso" && !item.automatic),
	);
	const collected = roundMoney(
		sales.reduce((total, sale) => total + sale.paid, 0) + manualIncome,
	);
	const expenses = sumMovements(
		transactions.filter((item) => item.type === "Egreso"),
	);

	return {
		sales,
		transactions,
		...getSalesTotals(sales),
		collected,
		expenses,
		/** Utilidad (caja) = Cobrado − Egresos. */
		profit: roundMoney(collected - expenses),
		goalProgress:
			project.incomeGoal > 0 ? (collected / project.incomeGoal) * 100 : null,
	};
}
