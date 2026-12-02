import { roundMoney } from "../../../core/lib/round-money";
import type { ReportCashMovement } from "./models/report-cash-movement";
import type { ReportMonthlyFlowPoint } from "./models/report-monthly-flow-point";

const monthLabels = [
	"Ene",
	"Feb",
	"Mar",
	"Abr",
	"May",
	"Jun",
	"Jul",
	"Ago",
	"Sep",
	"Oct",
	"Nov",
	"Dic",
];

function getMonthKey(date: Date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function getMonthlyFlow(
	movements: ReportCashMovement[],
	today: Date,
	months = 6,
): ReportMonthlyFlowPoint[] {
	const points: ReportMonthlyFlowPoint[] = [];

	for (let index = months - 1; index >= 0; index -= 1) {
		const date = new Date(today.getFullYear(), today.getMonth() - index, 1);
		const key = getMonthKey(date);
		const monthMovements = movements.filter(
			(movement) => movement.date.slice(0, 7) === key,
		);
		const income = monthMovements
			.filter((movement) => movement.type === "Ingreso")
			.reduce((sum, movement) => sum + movement.amount, 0);
		const expenses = monthMovements
			.filter((movement) => movement.type === "Egreso")
			.reduce((sum, movement) => sum + movement.amount, 0);

		points.push({
			month: monthLabels[date.getMonth()],
			income: roundMoney(income),
			expenses: roundMoney(expenses),
		});
	}

	return points;
}
