import type { BankOverview } from "../models/bank-overview";

export interface BankRepository {
	/** `today` (AAAA-MM-DD) fija cuál es el mes actual de la gráfica y la tendencia. */
	getBank(today: string): Promise<BankOverview>;
}
