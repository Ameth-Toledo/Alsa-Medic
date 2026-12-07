import type { TransactionType } from "./transaction-type";

/** Un movimiento manual tal como se manda a la API; el folio y el número los asigna ella. */
export interface TransactionInput {
	type: TransactionType;
	amount: number;
	date: string;
	category: string;
	concept: string;
	projectId?: string;
}
