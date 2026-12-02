import type { SparklineBar } from "./sparkline-bar";

/** Barra de la tendencia con lo que se muestra al pasar el cursor. */
export interface TrendBar extends SparklineBar {
	/** Etiqueta del mes, p. ej. "Nov". */
	month: string;
	/** Neto del mes (ingresos − egresos). */
	net: number;
}
