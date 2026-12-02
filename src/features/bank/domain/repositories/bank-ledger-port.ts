import type { BankMovement } from "../models/bank-movement";

/** Puerto hacia el libro de movimientos. */
export interface BankLedgerPort {
	getMovements(): BankMovement[];
}
