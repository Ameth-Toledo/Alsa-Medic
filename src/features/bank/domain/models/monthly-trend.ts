export interface MonthlyTrend {
	/** Ingresos del mes actual. */
	income: number;
	/** Egresos del mes actual. */
	expense: number;
	/** Ingresos menos egresos del mes actual. */
	net: number;
	/** Cuánto subió o bajó el neto respecto al mes anterior; `null` si no hay mes anterior. */
	netChange: number | null;
	/** Neto de cada mes, del más antiguo al actual. */
	series: number[];
}
