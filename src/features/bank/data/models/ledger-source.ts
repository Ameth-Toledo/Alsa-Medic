import type { BankMovement } from "../../domain/models/bank-movement";

/** Origen de movimientos que entrega quien compone la app. */
export interface LedgerSource {
	execute(): BankMovement[];
}
