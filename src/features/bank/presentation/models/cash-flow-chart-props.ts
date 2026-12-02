import type { CashFlowPoint } from "./cash-flow-point";

export interface CashFlowChartProps {
	points: CashFlowPoint[];
	/** Marcas del eje vertical, de menor a mayor. */
	ticks: number[];
}
