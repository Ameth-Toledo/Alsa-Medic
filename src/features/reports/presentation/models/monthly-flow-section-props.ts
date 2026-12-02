import type { ReportMonthlyFlowPoint } from "../../domain/models/report-monthly-flow-point";

export interface MonthlyFlowSectionProps {
	flow: ReportMonthlyFlowPoint[];
	ticks: number[];
}
