/** Movimiento de una venta; en el respaldo solo aparecen abonos. */
export interface LegacySaleMovement {
	id: string;
	type: string;
	amount: number;
	date: string;
	method?: string;
	ref?: string;
	note?: string;
}
