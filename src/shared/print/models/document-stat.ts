export interface DocumentStat {
	label: string;
	value: string;
	/** `alert` pinta el valor en rojo, para saldos pendientes. */
	tone?: "default" | "alert";
}
