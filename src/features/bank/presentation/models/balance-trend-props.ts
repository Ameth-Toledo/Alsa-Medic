import type { MonthlyTrend } from "../../domain/models/monthly-trend";
import type { SparklineBar } from "./sparkline-bar";

export interface BalanceTrendProps {
	trend: MonthlyTrend;
	bars: SparklineBar[];
	/** Etiqueta del mes actual, p. ej. "dic". */
	monthLabel: string;
}
