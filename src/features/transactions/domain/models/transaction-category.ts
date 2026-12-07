import type { TransactionType } from "./transaction-type";

export interface TransactionCategory {
	type: TransactionType;
	name: string;
	/** Solo la genera el sistema (crédito recibido, pago de crédito); no se elige a mano. */
	system: boolean;
}
