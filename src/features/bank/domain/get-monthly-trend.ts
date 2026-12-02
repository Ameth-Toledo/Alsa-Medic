import { roundMoney } from "../../../core/lib/round-money";
import type { MonthlyCashFlow } from "./models/monthly-cash-flow";
import type { MonthlyTrend } from "./models/monthly-trend";

/** Resume el flujo mensual; el último mes es el actual. */
export function getMonthlyTrend(cashFlow: MonthlyCashFlow[]): MonthlyTrend {
	const series = cashFlow.map((item) => roundMoney(item.income - item.expense));
	const current = cashFlow[cashFlow.length - 1];
	const previous = series[series.length - 2];
	const net = series[series.length - 1] ?? 0;

	return {
		income: current?.income ?? 0,
		expense: current?.expense ?? 0,
		net,
		netChange: previous === undefined ? null : roundMoney(net - previous),
		series,
	};
}
