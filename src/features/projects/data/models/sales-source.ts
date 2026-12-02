import type { SaleRecord } from "./sale-record";

/** Acceso a las ventas que entrega quien compone la app. */
export interface SalesSource<T extends SaleRecord> {
	getSales(): T[];
	saveSale(sale: T): void;
}
