import type { Transaction } from "../../domain/models/transaction";

/** Movimiento con lo que la tabla muestra ya resuelto. */
export interface TransactionRow {
	transaction: Transaction;
	code: string;
	projectName: string;
}
