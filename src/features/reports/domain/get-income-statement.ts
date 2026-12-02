import { roundMoney } from "../../../core/lib/round-money";
import { getNetMargin } from "./get-net-margin";
import type { ReportCashMovement } from "./models/report-cash-movement";
import type { ReportIncomeStatement } from "./models/report-income-statement";

export function getIncomeStatement(
	movements: ReportCashMovement[],
): ReportIncomeStatement {
	const income = roundMoney(
		movements
			.filter((movement) => movement.type === "Ingreso")
			.reduce((sum, movement) => sum + movement.amount, 0),
	);
	const expenses = roundMoney(
		movements
			.filter((movement) => movement.type === "Egreso")
			.reduce((sum, movement) => sum + movement.amount, 0),
	);
	const profit = roundMoney(income - expenses);

	return {
		income,
		expenses,
		profit,
		margin: getNetMargin(income, profit),
		movementCount: movements.length,
	};
}
