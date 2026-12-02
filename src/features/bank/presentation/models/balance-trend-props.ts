import type { MonthlyTrend } from "../../domain/models/monthly-trend";
import type { TrendBar } from "./trend-bar";

export interface BalanceTrendProps {
	trend: MonthlyTrend;
	bars: TrendBar[];
	/** Etiqueta del mes actual, p. ej. "dic". */
	monthLabel: string;
}
