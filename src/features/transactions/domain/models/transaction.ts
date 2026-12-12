import type { TransactionType } from "./transaction-type";

export interface Transaction {
	id: string;
	number: number;
	date: string;
	type: TransactionType;
	amount: number;
	category: string;
	concept: string;
	/**
	 * No se edita ni elimina desde el libro porque otro registro depende de él:
	 * abonos de ventas, pagos de otros módulos y el ingreso por crédito, que aunque
	 * se captura en la modal queda ligado a un pasivo del mismo importe.
	 */
	automatic: boolean;
	projectId?: string;
	/** Folio propio cuando no pertenece al consecutivo `MOV-`. */
	code?: string;
	/** Venta que originó el cobro. */
	saleFolio?: string;
	/** Abono de venta que originó el cobro: permite corregirlo desde el libro. */
	salePaymentId?: string;
	/** Proyecto identificado por nombre, como lo guardan las ventas. */
	projectName?: string;
}
