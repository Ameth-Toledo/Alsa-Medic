import { roundMoney } from "../../../core/lib/round-money";
import type { Project } from "./models/project";
import type { ProjectDetailFigures } from "./models/project-detail-figures";
import type { ProjectMovement } from "./models/project-movement";
import type { ProjectSale } from "./models/project-sale";

function sum(values: number[]) {
	return roundMoney(values.reduce((total, value) => total + value, 0));
}

/** Todas las cifras del detalle salen de aquí para que siempre coincidan. */
export function getProjectDetailFigures(
	project: Pick<Project, "incomeGoal">,
	sales: ProjectSale[],
	movements: ProjectMovement[],
): ProjectDetailFigures {
	// Los abonos y otros ingresos automáticos ya se cuentan en la venta o son financiamiento.
	const manualIncome = sum(
		movements
			.filter((item) => item.type === "Ingreso" && !item.automatic)
			.map((item) => item.amount),
	);
	const collected = roundMoney(sum(sales.map((sale) => sale.paid)) + manualIncome);
	const expenses = sum(
		movements.filter((item) => item.type === "Egreso").map((item) => item.amount),
	);

	return {
		billed: sum(sales.map((sale) => sale.total)),
		due: sum(sales.map((sale) => sale.balance)),
		collected,
		expenses,
		profit: roundMoney(collected - expenses),
		goalProgress: project.incomeGoal > 0 ? (collected / project.incomeGoal) * 100 : null,
	};
}
