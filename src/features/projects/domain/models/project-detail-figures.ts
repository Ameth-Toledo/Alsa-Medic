export interface ProjectDetailFigures {
	billed: number;
	due: number;
	/** Cobrado en ventas más ingresos manuales del proyecto. */
	collected: number;
	expenses: number;
	/** Utilidad (caja) = Cobrado − Egresos. */
	profit: number;
	/** Porcentaje de la meta de ingresos; `null` si no hay meta. */
	goalProgress: number | null;
}
